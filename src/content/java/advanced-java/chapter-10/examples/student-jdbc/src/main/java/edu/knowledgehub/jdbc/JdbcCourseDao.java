package edu.knowledgehub.jdbc;
import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
public final class JdbcCourseDao implements CourseDao {
    private final DataSource source;
    public JdbcCourseDao(DataSource source) { this.source = source; }
    public Course insert(String code, String title, int capacity) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("INSERT INTO courses (code, title, capacity) VALUES (?, ?, ?)", Statement.RETURN_GENERATED_KEYS)) {
            p.setString(1, code); p.setString(2, title); p.setInt(3, capacity); p.executeUpdate();
            try (ResultSet keys = p.getGeneratedKeys()) { if (!keys.next()) throw new SQLException("No course ID returned"); return new Course(keys.getLong(1), code, title, capacity, 0); }
        }
    }
    public Optional<Course> findById(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("SELECT id, code, title, capacity, seats_taken FROM courses WHERE id = ?")) {
            p.setLong(1, id); try (ResultSet rows = p.executeQuery()) { return rows.next() ? Optional.of(map(rows)) : Optional.empty(); }
        }
    }
    public List<Course> findAll() throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("SELECT id, code, title, capacity, seats_taken FROM courses ORDER BY code"); ResultSet rows = p.executeQuery()) {
            List<Course> result = new ArrayList<>(); while (rows.next()) result.add(map(rows)); return result;
        }
    }
    public boolean update(long id, String code, String title, int capacity) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("UPDATE courses SET code = ?, title = ?, capacity = ? WHERE id = ?")) { p.setString(1, code); p.setString(2, title); p.setInt(3, capacity); p.setLong(4, id); return p.executeUpdate() == 1; }
    }
    public boolean delete(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("DELETE FROM courses WHERE id = ?")) { p.setLong(1, id); return p.executeUpdate() == 1; }
    }
    private static Course map(ResultSet rows) throws SQLException { return new Course(rows.getLong("id"), rows.getString("code"), rows.getString("title"), rows.getInt("capacity"), rows.getInt("seats_taken")); }
}
