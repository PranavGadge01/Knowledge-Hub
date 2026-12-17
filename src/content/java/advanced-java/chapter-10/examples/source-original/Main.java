import java.sql.*;
// Historical source transcription, physical PDF pages 2–3. See README.md before running.
public class Main {
    private static final String url = "jdbc:mysql://localhost:3306/JDBC";
    private static String userName = "root";
    private static String password = "root";
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (Exception e) {
            System.out.println("Error while loading driver");
            e.printStackTrace();
        }
        try {
            Connection con = DriverManager.getConnection(url, userName, password);
            Statement statement = con.createStatement();
            String insertQuery = "INSERT INTO employees (id, name) VALUES (2, 'BCD')";
            int no_of_rows_affected = statement.executeUpdate(insertQuery);
            System.out.println("Rows inserted: " + no_of_rows_affected);
            String selectQuery = "SELECT * FROM employees";
            ResultSet resultSet = statement.executeQuery(selectQuery);
            while (resultSet.next()) {
                System.out.println(resultSet.getInt("id"));
            }
            resultSet.close();
            statement.close();
            con.close();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
