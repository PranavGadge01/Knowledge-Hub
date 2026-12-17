package edu.knowledgehub.jdbc;
import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import javax.sql.DataSource;
public final class Database implements AutoCloseable {
    private final HikariDataSource dataSource;
    public Database() {
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl(required("JDBC_URL", "jdbc:mysql://localhost:3306/java_master_notes"));
        config.setUsername(required("JDBC_USER", null));
        config.setPassword(required("JDBC_PASSWORD", null));
        config.setMaximumPoolSize(10);
        config.setMinimumIdle(2);
        config.setConnectionTimeout(5000);
        config.setPoolName("student-jdbc");
        dataSource = new HikariDataSource(config);
    }
    private static String required(String name, String fallback) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            if (fallback != null) return fallback;
            throw new IllegalStateException(name + " must be set in the environment");
        }
        return value;
    }
    public DataSource dataSource() { return dataSource; }
    @Override public void close() { dataSource.close(); }
}
