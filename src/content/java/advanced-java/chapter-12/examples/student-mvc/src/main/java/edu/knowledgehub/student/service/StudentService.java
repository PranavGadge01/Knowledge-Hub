package edu.knowledgehub.student.service;
import edu.knowledgehub.student.dao.Store;
import edu.knowledgehub.student.model.*;
import java.sql.SQLException;
import java.util.*;
public final class StudentService {
 private final Store store; public StudentService(Store store){this.store=store;}
 public Optional<User> login(String email,char[] password) throws SQLException {var user=store.findUser(email.trim().toLowerCase(Locale.ROOT));if(user.isEmpty()){Passwords.matches(password,"600000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=");return Optional.empty();}return Passwords.matches(password,user.get().passwordHash())?user:Optional.empty();}
 public void register(String name,String email,char[] password) throws SQLException {try{name=required(name,120);email=email(email);if(password.length<12||password.length>128)throw new IllegalArgumentException("Use a password of 12–128 characters.");store.register(name,email,Passwords.hash(password));}finally{Arrays.fill(password,(char)0);}}
 public List<Row> list(String kind,String q,int page){try{return store.list(kind,q,10,(page-1)*10);}catch(SQLException e){throw new IllegalStateException("Cannot read records",e);}}
 public long count(String kind,String q){try{return store.count(kind,q);}catch(SQLException e){throw new IllegalStateException("Cannot count records",e);}}
 public void save(String kind,long id,String name,String detail,Long parent) throws SQLException {name=required(name,kind.equals("departments")?100:kind.equals("courses")?160:120);detail=kind.equals("students")?email(detail):required(detail,kind.equals("courses")?20:40);if(kind.equals("students")&&parent==null)parent=1L;if(parent!=null&&parent<1)throw new IllegalArgumentException("Choose a valid department.");store.save(kind,id,name,detail,parent);}
 public void delete(String kind,long id) throws SQLException {if(id<1)throw new IllegalArgumentException("Choose a valid record.");store.delete(kind,id);}
 private static String required(String value,int max){String s=value==null?"":value.trim();if(s.isEmpty()||s.length()>max)throw new IllegalArgumentException("Supply a value of 1–"+max+" characters.");return s;}
 private static String email(String value){String s=required(value,254).toLowerCase(Locale.ROOT);int at=s.indexOf('@');if(s.chars().anyMatch(Character::isWhitespace)||at<1||s.lastIndexOf('@')!=at||s.lastIndexOf('.')<at+2||s.endsWith("."))throw new IllegalArgumentException("Enter a valid email address.");return s;}
}

