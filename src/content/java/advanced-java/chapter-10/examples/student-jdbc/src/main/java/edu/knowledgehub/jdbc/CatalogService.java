package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.List;
public final class CatalogService {
    private final DepartmentDao departments;
    private final CourseDao courses;
    public CatalogService(DepartmentDao departments, CourseDao courses) { this.departments = departments; this.courses = courses; }
    public List<Department> departments() throws SQLException { return departments.findAll(); }
    public Department addDepartment(String name) throws SQLException { return departments.insert(text(name, 100, "Department name")); }
    public boolean updateDepartment(long id, String name) throws SQLException { positive(id); return departments.update(id, text(name, 100, "Department name")); }
    public boolean deleteDepartment(long id) throws SQLException { positive(id); return departments.delete(id); }
    public List<Course> courses() throws SQLException { return courses.findAll(); }
    public Course addCourse(String code, String title, int capacity) throws SQLException { checkCapacity(capacity); return courses.insert(text(code, 20, "Course code"), text(title, 160, "Course title"), capacity); }
    public boolean updateCourse(long id, String code, String title, int capacity) throws SQLException { positive(id); checkCapacity(capacity); return courses.update(id, text(code, 20, "Course code"), text(title, 160, "Course title"), capacity); }
    public boolean deleteCourse(long id) throws SQLException { positive(id); return courses.delete(id); }
    private static String text(String value, int limit, String label) { if (value == null || value.isBlank() || value.trim().length() > limit) throw new IllegalArgumentException(label + " must contain 1–" + limit + " characters"); return value.trim(); }
    private static void positive(long id) { if (id <= 0) throw new IllegalArgumentException("ID must be positive"); }
    private static void checkCapacity(int capacity) { if (capacity <= 0) throw new IllegalArgumentException("Capacity must be positive"); }
}
