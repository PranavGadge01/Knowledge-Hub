package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
public interface StudentDao {
    Student insert(StudentInput input) throws SQLException;
    Optional<Student> findById(long id) throws SQLException;
    List<Student> findAll() throws SQLException;
    List<Student> searchByName(String name) throws SQLException;
    boolean update(long id, StudentInput input) throws SQLException;
    boolean delete(long id) throws SQLException;
}
