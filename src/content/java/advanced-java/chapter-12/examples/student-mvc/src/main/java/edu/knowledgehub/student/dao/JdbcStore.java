package edu.knowledgehub.student.dao;
import edu.knowledgehub.student.model.*;
import java.sql.*;
import java.util.*;
/** Each operation owns its connection. No Connection is shared between servlet threads. */
public final class JdbcStore implements Store {
 private final String url,user,password;
 public JdbcStore(String url,String user,String password){this.url=url;this.user=user;this.password=password;}
 private Connection open() throws SQLException {return DriverManager.getConnection(url,user,password);}
 private static String table(String kind){return switch(kind){case "students","courses","departments" -> kind;default -> throw new IllegalArgumentException("Unknown resource");};}
 private static String detailColumn(String kind){return kind.equals("students")?"email":"code";}
 public Optional<User> findUser(String email) throws SQLException {
  try(var c=open();var p=c.prepareStatement("SELECT id,email,password_hash,role FROM users WHERE email=?")){p.setString(1,email);try(var r=p.executeQuery()){return r.next()?Optional.of(new User(r.getLong(1),r.getString(2),r.getString(3),r.getString(4))):Optional.empty();}}
 }
 public void register(String name,String email,String hash) throws SQLException {
  try(var c=open()){c.setAutoCommit(false);try{
   try(var p=c.prepareStatement("INSERT INTO users(email,password_hash,role) VALUES (?,?,'STUDENT')")){p.setString(1,email);p.setString(2,hash);p.executeUpdate();}
   try(var p=c.prepareStatement("INSERT INTO students(name,email,department_id) VALUES (?,?,1)")){p.setString(1,name);p.setString(2,email);p.executeUpdate();}
   c.commit();
  }catch(SQLException e){c.rollback();throw e;}}
 }
 public List<Row> list(String kind,String query,int limit,int offset) throws SQLException {
  String t=table(kind), d=detailColumn(kind), parent=kind.equals("departments")?"NULL":"department_id";
  String sql="SELECT id,name,"+d+","+parent+" FROM "+t+" WHERE name LIKE ? OR "+d+" LIKE ? ORDER BY id LIMIT ? OFFSET ?";
  try(var c=open();var p=c.prepareStatement(sql)){p.setString(1,"%"+query+"%");p.setString(2,"%"+query+"%");p.setInt(3,limit);p.setInt(4,offset);try(var r=p.executeQuery()){List<Row> rows=new ArrayList<>();while(r.next()){long parentId=r.getLong(4);Long department=r.wasNull()?null:parentId;rows.add(new Row(r.getLong(1),r.getString(2),r.getString(3),department));}return rows;}}
 }
 public long count(String kind,String query) throws SQLException {
  String t=table(kind),d=detailColumn(kind);try(var c=open();var p=c.prepareStatement("SELECT COUNT(*) FROM "+t+" WHERE name LIKE ? OR "+d+" LIKE ?")){p.setString(1,"%"+query+"%");p.setString(2,"%"+query+"%");try(var r=p.executeQuery()){r.next();return r.getLong(1);}}
 }
 public void save(String kind,long id,String name,String detail,Long parentId) throws SQLException {
  String t=table(kind),d=detailColumn(kind);boolean parent=!kind.equals("departments"), update=id>0;
  if(kind.equals("students")&&update){
   try(var c=open()){c.setAutoCommit(false);try{
    String oldEmail;try(var lookup=c.prepareStatement("SELECT email FROM students WHERE id=?")){lookup.setLong(1,id);try(var r=lookup.executeQuery()){if(!r.next())throw new SQLException("Record no longer exists");oldEmail=r.getString(1);}}
    try(var account=c.prepareStatement("UPDATE users SET email=? WHERE email=?")){account.setString(1,detail);account.setString(2,oldEmail);account.executeUpdate();}
    try(var student=c.prepareStatement("UPDATE students SET name=?,email=?,department_id=? WHERE id=?")){student.setString(1,name);student.setString(2,detail);if(parentId==null)student.setNull(3,Types.BIGINT);else student.setLong(3,parentId);student.setLong(4,id);if(student.executeUpdate()==0)throw new SQLException("Record no longer exists");}
    c.commit();
   }catch(SQLException e){c.rollback();throw e;}}
   return;
  }
  String sql=update?"UPDATE "+t+" SET name=?,"+d+"=?"+(parent?",department_id=?":"")+" WHERE id=?":"INSERT INTO "+t+"(name,"+d+(parent?",department_id":"")+(kind.equals("courses")?",capacity,seats_taken":"")+") VALUES (?,?"+(parent?",?":"")+(kind.equals("courses")?",30,0":"")+")";
  try(var c=open();var p=c.prepareStatement(sql)){p.setString(1,name);p.setString(2,detail);int n=3;if(parent){if(parentId==null)p.setNull(n++,Types.BIGINT);else p.setLong(n++,parentId);}if(update)p.setLong(n,id);int changed=p.executeUpdate();if(update&&changed==0)throw new SQLException("Record no longer exists");}
 }
 public void delete(String kind,long id) throws SQLException {try(var c=open();var p=c.prepareStatement("DELETE FROM "+table(kind)+" WHERE id=?")){p.setLong(1,id);p.executeUpdate();}}
}


