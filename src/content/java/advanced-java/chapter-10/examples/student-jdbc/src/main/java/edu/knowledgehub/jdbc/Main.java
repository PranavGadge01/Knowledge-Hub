package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.Scanner;
public final class Main {
    private Main() { }
    public static void main(String[] args) {
        try (Database database = new Database(); Scanner input = new Scanner(System.in)) {
            StudentService students = new StudentService(new JdbcStudentDao(database.dataSource()));
            CatalogService catalog = new CatalogService(new JdbcDepartmentDao(database.dataSource()), new JdbcCourseDao(database.dataSource()));
            EnrollmentService enrollment = new EnrollmentService(database.dataSource());
            System.out.println("Student Management · JDBC");
            while (true) {
                System.out.println("1 list students · 2 add · 3 find · 4 update · 5 delete · 6 search");
                System.out.println("7 departments · 8 add department · 9 update department · 10 delete department");
                System.out.println("11 courses · 12 add course · 13 update course · 14 delete course · 15 enroll · 0 exit");
                if (!input.hasNextLine()) return;
                String choice = read(input, "> ");
                try {
                    switch (choice) {
                        case "0" -> { return; }
                        case "1" -> students.list().forEach(System.out::println);
                        case "2" -> System.out.println("Created " + students.add(studentInput(input)));
                        case "3" -> System.out.println(students.find(id(input, "Student ID: ")).map(Object::toString).orElse("No student matched"));
                        case "4" -> { long id = id(input, "Student ID: "); outcome(students.update(id, studentInput(input)), "Updated"); }
                        case "5" -> outcome(students.delete(id(input, "Student ID: ")), "Deleted");
                        case "6" -> students.search(read(input, "Name contains: ")).forEach(System.out::println);
                        case "7" -> catalog.departments().forEach(System.out::println);
                        case "8" -> System.out.println("Created " + catalog.addDepartment(read(input, "Department name: ")));
                        case "9" -> outcome(catalog.updateDepartment(id(input, "Department ID: "), read(input, "New name: ")), "Updated");
                        case "10" -> outcome(catalog.deleteDepartment(id(input, "Department ID: ")), "Deleted");
                        case "11" -> catalog.courses().forEach(System.out::println);
                        case "12" -> System.out.println("Created " + catalog.addCourse(read(input, "Course code: "), read(input, "Course title: "), capacity(input)));
                        case "13" -> outcome(catalog.updateCourse(id(input, "Course ID: "), read(input, "Course code: "), read(input, "Course title: "), capacity(input)), "Updated");
                        case "14" -> outcome(catalog.deleteCourse(id(input, "Course ID: ")), "Deleted");
                        case "15" -> { enrollment.enroll(id(input, "Student ID: "), id(input, "Course ID: ")); System.out.println("Enrollment committed"); }
                        default -> System.out.println("Choose one of the numbered actions.");
                    }
                } catch (IllegalArgumentException error) { System.out.println("Input rejected: " + error.getMessage()); }
                catch (SQLException error) { System.out.println(databaseMessage(error)); }
            }
        } catch (RuntimeException error) { System.err.println("Startup failed. Check JDBC_URL, JDBC_USER, JDBC_PASSWORD, server availability and schema.sql. " + error.getClass().getSimpleName()); }
    }
    private static StudentInput studentInput(Scanner input) { return new StudentInput(read(input, "Name: "), read(input, "Email: "), id(input, "Department ID: ")); }
    private static String read(Scanner input, String prompt) { System.out.print(prompt); return input.nextLine().trim(); }
    private static long id(Scanner input, String prompt) { return Long.parseLong(read(input, prompt)); }
    private static int capacity(Scanner input) { return Integer.parseInt(read(input, "Capacity: ")); }
    private static void outcome(boolean changed, String verb) { System.out.println(changed ? verb : "No row matched"); }
    private static String databaseMessage(SQLException error) {
        String state = error.getSQLState();
        if (state != null && state.startsWith("23")) return "Database rule rejected this action: check duplicate values, missing references or existing enrollments.";
        if (state != null && state.startsWith("08")) return "Database connection failed. Check the server and connection settings.";
        return "Database operation failed (SQLState " + (state == null ? "unavailable" : state) + "). Check capacity, data and server logs.";
    }
}
