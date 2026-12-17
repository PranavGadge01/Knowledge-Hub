package edu.knowledgehub.jdbc;
import javax.sql.DataSource;
import java.sql.*;
public final class EnrollmentService {
    private final DataSource source;
    public EnrollmentService(DataSource source) { this.source = source; }
    public void enroll(long studentId, long courseId) throws SQLException {
        if (studentId <= 0 || courseId <= 0) throw new IllegalArgumentException("Student and course IDs must be positive");
        String reserve = "UPDATE courses SET seats_taken = seats_taken + 1 WHERE id = ? AND seats_taken < capacity";
        String add = "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)";
        try (Connection c = source.getConnection()) {
            boolean old = c.getAutoCommit();
            SQLException primaryFailure = null;
            boolean transactionEnded = false;
            c.setAutoCommit(false);
            try {
                try (PreparedStatement p = c.prepareStatement(reserve); PreparedStatement i = c.prepareStatement(add)) {
                    p.setLong(1, courseId);
                    if (p.executeUpdate() != 1) throw new SQLException("Course is full or does not exist");
                    i.setLong(1, studentId); i.setLong(2, courseId); i.executeUpdate();
                    c.commit();
                    transactionEnded = true;
                }
            } catch (SQLException failure) {
                primaryFailure = failure;
                try { c.rollback(); transactionEnded = true; } catch (SQLException rollbackFailure) { failure.addSuppressed(rollbackFailure); }
                throw failure;
            } finally {
                try { if (transactionEnded) c.setAutoCommit(old); }
                catch (SQLException resetFailure) { if (primaryFailure != null) primaryFailure.addSuppressed(resetFailure); else throw resetFailure; }
            }
        }
    }
}
