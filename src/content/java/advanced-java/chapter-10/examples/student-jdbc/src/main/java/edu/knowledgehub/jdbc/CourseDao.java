package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
public interface CourseDao {
    Course insert(String code, String title, int capacity) throws SQLException;
    Optional<Course> findById(long id) throws SQLException;
    List<Course> findAll() throws SQLException;
    boolean update(long id, String code, String title, int capacity) throws SQLException;
    boolean delete(long id) throws SQLException;
}
