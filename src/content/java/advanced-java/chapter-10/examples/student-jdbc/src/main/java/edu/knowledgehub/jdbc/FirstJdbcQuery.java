package edu.knowledgehub.jdbc;
import java.sql.*;
/** First runnable stage: DriverManager + one parameterized SELECT; no DAO or pool yet. */
public final class FirstJdbcQuery {
    private FirstJdbcQuery() { }
    public static void main(String[] args) throws SQLException {
        long id = args.length == 0 ? 1 : Long.parseLong(args[0]);
        String url = System.getenv().getOrDefault("JDBC_URL", "jdbc:mysql://localhost:3306/java_master_notes");
        String user = required("JDBC_USER");
        String password = required("JDBC_PASSWORD");
        String query = "SELECT id, name, email, department_id FROM students WHERE id = ?";
        try (Connection connection = DriverManager.getConnection(url, user, password);
             PreparedStatement statement = connection.prepareStatement(query)) {
            statement.setLong(1, id);
            try (ResultSet rows = statement.executeQuery()) {
                if (rows.next()) System.out.println(rows.getLong("id") + " · " + rows.getString("name") + " · " + rows.getString("email"));
                else System.out.println("No student matched " + id);
            }
        }
    }
    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) throw new IllegalStateException(name + " must be set");
        return value;
    }
}
