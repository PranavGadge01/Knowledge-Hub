package edu.knowledgehub.student.dao;
import edu.knowledgehub.student.model.*;
import java.sql.SQLException;
import java.util.*;
public interface Store {
 Optional<User> findUser(String email) throws SQLException;
 void register(String name,String email,String passwordHash) throws SQLException;
 List<Row> list(String kind,String query,int limit,int offset) throws SQLException;
 long count(String kind,String query) throws SQLException;
 void save(String kind,long id,String name,String detail,Long parentId) throws SQLException;
 void delete(String kind,long id) throws SQLException;
}
