package edu.knowledgehub.jdbc;
import javax.sql.DataSource;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
public final class JdbcDepartmentDao implements DepartmentDao {
    private final DataSource source;
    public JdbcDepartmentDao(DataSource source) { this.source = source; }
    public Department insert(String name) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("INSERT INTO departments (name) VALUES (?)", Statement.RETURN_GENERATED_KEYS)) {
            p.setString(1, name); p.executeUpdate();
            try (ResultSet keys = p.getGeneratedKeys()) { if (!keys.next()) throw new SQLException("No department ID returned"); return new Department(keys.getLong(1), name); }
        }
    }
    public Optional<Department> findById(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("SELECT id, name FROM departments WHERE id = ?")) {
            p.setLong(1, id); try (ResultSet rows = p.executeQuery()) { return rows.next() ? Optional.of(new Department(rows.getLong("id"), rows.getString("name"))) : Optional.empty(); }
        }
    }
    public List<Department> findAll() throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("SELECT id, name FROM departments ORDER BY name, id"); ResultSet rows = p.executeQuery()) {
            List<Department> result = new ArrayList<>(); while (rows.next()) result.add(new Department(rows.getLong("id"), rows.getString("name"))); return result;
        }
    }
    public boolean update(long id, String name) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("UPDATE departments SET name = ? WHERE id = ?")) { p.setString(1, name); p.setLong(2, id); return p.executeUpdate() == 1; }
    }
    public boolean delete(long id) throws SQLException {
        try (Connection c = source.getConnection(); PreparedStatement p = c.prepareStatement("DELETE FROM departments WHERE id = ?")) { p.setLong(1, id); return p.executeUpdate() == 1; }
    }
}
