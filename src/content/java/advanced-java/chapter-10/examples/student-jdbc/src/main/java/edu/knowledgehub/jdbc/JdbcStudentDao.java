package edu.knowledgehub.jdbc;
import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
public final class JdbcStudentDao implements StudentDao {
    private static final String COLUMNS = "id, name, email, department_id";
    private final DataSource source;
    public JdbcStudentDao(DataSource source) { this.source = source; }
    public Student insert(StudentInput input) throws SQLException {
        String sql = "INSERT INTO students (name, email, department_id) VALUES (?, ?, ?)";
        try (Connection c = source.getConnection(); PreparedStatement ps = c.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, input.name()); ps.setString(2, input.email()); ps.setLong(3, input.departmentId());
            if (ps.executeUpdate() != 1) throw new SQLException("Expected one inserted student");
            try (ResultSet keys = ps.getGeneratedKeys()) {
                if (!keys.next()) throw new SQLException("Database returned no generated ID");
                return new Student(keys.getLong(1), input.name(), input.email(), input.departmentId());
            }
        }
    }
    public Optional<Student> findById(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement ps = c.prepareStatement("SELECT " + COLUMNS + " FROM students WHERE id = ?")) {
            ps.setLong(1, id);
            try (ResultSet rs = ps.executeQuery()) { return rs.next() ? Optional.of(map(rs)) : Optional.empty(); }
        }
    }
    public List<Student> findAll() throws SQLException { return query("SELECT " + COLUMNS + " FROM students ORDER BY id", null); }
    public List<Student> searchByName(String name) throws SQLException { return query("SELECT " + COLUMNS + " FROM students WHERE name LIKE ? ORDER BY name, id", "%" + name + "%"); }
    private List<Student> query(String sql, String parameter) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement ps = c.prepareStatement(sql)) {
            if (parameter != null) ps.setString(1, parameter);
            try (ResultSet rs = ps.executeQuery()) {
                List<Student> result = new ArrayList<>();
                while (rs.next()) result.add(map(rs));
                return result;
            }
        }
    }
    public boolean update(long id, StudentInput input) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement ps = c.prepareStatement("UPDATE students SET name = ?, email = ?, department_id = ? WHERE id = ?")) {
            ps.setString(1, input.name()); ps.setString(2, input.email()); ps.setLong(3, input.departmentId()); ps.setLong(4, id);
            return ps.executeUpdate() == 1;
        }
    }
    public boolean delete(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement ps = c.prepareStatement("DELETE FROM students WHERE id = ?")) { ps.setLong(1, id); return ps.executeUpdate() == 1; }
    }
    private static Student map(ResultSet rs) throws SQLException { return new Student(rs.getLong("id"), rs.getString("name"), rs.getString("email"), rs.getLong("department_id")); }
}
