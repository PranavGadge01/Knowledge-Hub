package edu.knowledgehub.jdbc;
import org.h2.jdbcx.JdbcDataSource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import javax.sql.DataSource;
import java.sql.*;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;

/** Real JDBC calls against isolated H2 MySQL mode; not a live MySQL compatibility test. */
class JdbcIntegrationTest {
    private DataSource source;
    private StudentService students;
    private CatalogService catalog;
    private long department;
    @BeforeEach void setup() throws SQLException {
        JdbcDataSource database = new JdbcDataSource();
        database.setURL("jdbc:h2:mem:" + UUID.randomUUID() + ";MODE=MySQL;DB_CLOSE_DELAY=-1");
        source = database;
        try (Connection c = source.getConnection(); Statement sql = c.createStatement()) {
            sql.execute("CREATE TABLE departments (id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL UNIQUE)");
            sql.execute("CREATE TABLE students (id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(254) NOT NULL UNIQUE, department_id BIGINT NOT NULL REFERENCES departments(id))");
            sql.execute("CREATE TABLE courses (id BIGINT AUTO_INCREMENT PRIMARY KEY, code VARCHAR(20) NOT NULL UNIQUE, title VARCHAR(160) NOT NULL, capacity INT NOT NULL CHECK (capacity > 0), seats_taken INT NOT NULL DEFAULT 0 CHECK (seats_taken >= 0 AND seats_taken <= capacity))");
            sql.execute("CREATE TABLE enrollments (student_id BIGINT REFERENCES students(id), course_id BIGINT REFERENCES courses(id), PRIMARY KEY (student_id, course_id))");
        }
        students = new StudentService(new JdbcStudentDao(source));
        catalog = new CatalogService(new JdbcDepartmentDao(source), new JdbcCourseDao(source));
        department = catalog.addDepartment("Computer Science").id();
    }
    @Test void studentCrudAndBoundQuoteCharacters() throws SQLException {
        Student created = students.add(new StudentInput("  O'Neil  ", "oneil@example.edu", department));
        assertTrue(created.id() > 0);
        assertEquals("O'Neil", students.find(created.id()).orElseThrow().name());
        assertEquals(1, students.search("O'Neil").size());
        assertTrue(students.search("' OR '1'='1").isEmpty());
        assertTrue(students.update(created.id(), new StudentInput("Neel", "neel@example.edu", department)));
        assertEquals("Neel", students.list().get(0).name());
        assertTrue(students.delete(created.id()));
        assertFalse(students.delete(created.id()));
        assertTrue(students.find(created.id()).isEmpty());
    }
    @Test void databaseConstraintsRemainFinalGuard() throws SQLException {
        students.add(new StudentInput("Asha", "asha@example.edu", department));
        assertThrows(SQLException.class, () -> students.add(new StudentInput("Other", "asha@example.edu", department)));
        assertThrows(SQLException.class, () -> students.add(new StudentInput("Other", "other@example.edu", 99999)));
        assertThrows(SQLException.class, () -> catalog.deleteDepartment(department));
    }
    @Test void catalogManagementAndMissingRows() throws SQLException {
        Department business = catalog.addDepartment("Business");
        assertTrue(catalog.updateDepartment(business.id(), "Commerce"));
        assertEquals("Commerce", new JdbcDepartmentDao(source).findById(business.id()).orElseThrow().name());
        assertTrue(catalog.deleteDepartment(business.id()));
        assertFalse(catalog.updateDepartment(business.id(), "Gone"));
        Course course = catalog.addCourse("DB201", "Database Systems", 2);
        assertTrue(catalog.updateCourse(course.id(), "DB202", "Advanced Databases", 3));
        assertEquals(3, new JdbcCourseDao(source).findById(course.id()).orElseThrow().capacity());
        assertTrue(catalog.deleteCourse(course.id()));
        assertTrue(catalog.courses().isEmpty());
    }
    @Test void enrollmentCommitsBothChangesAndRollsBackDuplicateReservation() throws SQLException {
        Student student = students.add(new StudentInput("Asha", "asha@example.edu", department));
        Course course = catalog.addCourse("DB201", "Database Systems", 2);
        EnrollmentService service = new EnrollmentService(source);
        service.enroll(student.id(), course.id());
        assertEquals(1, count("SELECT COUNT(*) FROM enrollments"));
        assertEquals(1, count("SELECT seats_taken FROM courses"));
        assertThrows(SQLException.class, () -> service.enroll(student.id(), course.id()));
        assertEquals(1, count("SELECT seats_taken FROM courses"), "Duplicate insert must roll back the seat increment");
        assertEquals(1, count("SELECT COUNT(*) FROM enrollments"));
    }
    @Test void enrollmentRejectsFullCourseAndRollsBackMissingStudent() throws SQLException {
        Student student = students.add(new StudentInput("Asha", "asha@example.edu", department));
        Course course = catalog.addCourse("DB201", "Database Systems", 1);
        EnrollmentService service = new EnrollmentService(source);
        assertThrows(SQLException.class, () -> service.enroll(99999, course.id()));
        assertEquals(0, count("SELECT seats_taken FROM courses"));
        service.enroll(student.id(), course.id());
        Student second = students.add(new StudentInput("Ravi", "ravi@example.edu", department));
        assertThrows(SQLException.class, () -> service.enroll(second.id(), course.id()));
        assertEquals(1, count("SELECT seats_taken FROM courses"));
        assertEquals(1, count("SELECT COUNT(*) FROM enrollments"));
    }
    private int count(String query) throws SQLException {
        try (Connection c = source.getConnection(); Statement statement = c.createStatement(); ResultSet rows = statement.executeQuery(query)) { rows.next(); return rows.getInt(1); }
    }
}
