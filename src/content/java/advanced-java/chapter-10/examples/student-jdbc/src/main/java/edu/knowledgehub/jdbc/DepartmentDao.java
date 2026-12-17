package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
public interface DepartmentDao {
    Department insert(String name) throws SQLException;
    Optional<Department> findById(long id) throws SQLException;
    List<Department> findAll() throws SQLException;
    boolean update(long id, String name) throws SQLException;
    boolean delete(long id) throws SQLException;
}
