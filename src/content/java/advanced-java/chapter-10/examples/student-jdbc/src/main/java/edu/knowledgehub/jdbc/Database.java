package edu.knowledgehub.jdbc;
import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import javax.sql.DataSource;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;
public final class Database implements AutoCloseable {
    private final HikariDataSource dataSource;
    public Database() {
        Properties defaults = new Properties();
        try (InputStream input = Database.class.getResourceAsStream("/database.properties")) {
            if (input != null) defaults.load(input);
        } catch (IOException error) { throw new IllegalStateException("Cannot read database.properties", error); }
        HikariConfig config = new HikariConfig();
        config.setJdbcUrl(required("JDBC_URL", defaults.getProperty("jdbc.url", "jdbc:mysql://localhost:3306/java_master_notes")));
        config.setUsername(required("JDBC_USER", null));
        config.setPassword(required("JDBC_PASSWORD", null));
        config.setMaximumPoolSize(Integer.parseInt(defaults.getProperty("pool.maximum", "10")));
        config.setMinimumIdle(Integer.parseInt(defaults.getProperty("pool.minimumIdle", "2")));
        config.setConnectionTimeout(Long.parseLong(defaults.getProperty("pool.connectionTimeoutMs", "5000")));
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
