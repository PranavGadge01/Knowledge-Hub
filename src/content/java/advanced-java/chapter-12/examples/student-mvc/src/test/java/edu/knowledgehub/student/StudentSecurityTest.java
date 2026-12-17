package edu.knowledgehub.student;
import edu.knowledgehub.student.dao.JdbcStore;
import edu.knowledgehub.student.service.Passwords;
import org.junit.jupiter.api.*;
import java.sql.*;
import java.util.UUID;
import static org.junit.jupiter.api.Assertions.*;
final class StudentSecurityTest {
 private String url; private JdbcStore store;
 @BeforeEach void database() throws Exception {
  url="jdbc:h2:mem:"+UUID.randomUUID()+";MODE=MySQL;DB_CLOSE_DELAY=-1";
  try(var c=DriverManager.getConnection(url,"sa","");var s=c.createStatement()){
   s.execute("CREATE TABLE departments(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(100),code VARCHAR(40) UNIQUE)");
   s.execute("CREATE TABLE students(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(120),email VARCHAR(254) UNIQUE,department_id BIGINT NOT NULL REFERENCES departments(id))");
   s.execute("CREATE TABLE courses(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(160),code VARCHAR(20) UNIQUE,department_id BIGINT REFERENCES departments(id),capacity INT NOT NULL,seats_taken INT NOT NULL)");
   s.execute("CREATE TABLE users(id BIGINT PRIMARY KEY AUTO_INCREMENT,email VARCHAR(254) UNIQUE,password_hash VARCHAR(400),role VARCHAR(16))");
   s.execute("INSERT INTO departments(id,name,code) VALUES(1,'Computer Science','CS')");
  }
  store=new JdbcStore(url,"sa","");
 }
 @Test void saltedPasswordHashAndWrongPassword(){
  String first=Passwords.hash("correct horse battery".toCharArray()),second=Passwords.hash("correct horse battery".toCharArray());
  assertNotEquals(first,second); assertTrue(Passwords.matches("correct horse battery".toCharArray(),first)); assertFalse(Passwords.matches("wrong password".toCharArray(),first));
 }
 @Test void queryValuesAreDataAndTableNamesAreAllowlisted() throws Exception {
  store.save("students",0,"O'Reilly","o'reilly@example.test",1L);
  assertEquals(1,store.list("students","O'Reilly",10,0).size());
  assertEquals(0,store.list("students","' OR 1=1 --",10,0).size());
  assertThrows(IllegalArgumentException.class,()->store.list("students; DROP TABLE students","",10,0));
 }
 @Test void registrationRollsBackUserWhenStudentInsertFails() throws Exception {
  store.save("students",0,"Existing","duplicate@example.test",1L);
  assertThrows(SQLException.class,()->store.register("Duplicate","duplicate@example.test","demo-hash"));
  assertTrue(store.findUser("duplicate@example.test").isEmpty());
 }
 @Test void crudAndPaginationPreserveOwnedRecords() throws Exception {
  for(int n=0;n<12;n++)store.save("students",0,"Learner "+n,"learner"+n+"@example.test",1L);
  assertEquals(12,store.count("students","Learner")); assertEquals(2,store.list("students","Learner",10,10).size());
  long id=store.list("students","learner0@",10,0).get(0).id();store.save("students",id,"Changed","learner0@example.test",1L);
  assertEquals("Changed",store.list("students","learner0@",10,0).get(0).name());store.delete("students",id);assertEquals(11,store.count("students",""));
 }
 @Test void editingStudentEmailAlsoUpdatesItsLoginAccountAtomically() throws Exception {
  store.register("Asha Rao","asha@example.test","demo-hash");
  long id=store.list("students","asha@example.test",10,0).get(0).id();
  store.save("students",id,"Asha Rao","asha.rao@example.test",1L);
  assertTrue(store.findUser("asha@example.test").isEmpty());
  assertTrue(store.findUser("asha.rao@example.test").isPresent());
  assertEquals("asha.rao@example.test",store.list("students","asha.rao@example.test",10,0).get(0).detail());
  store.register("Other Student","taken@example.test","demo-hash");
  assertThrows(SQLException.class,()->store.save("students",id,"Asha Rao","taken@example.test",1L));
  assertTrue(store.findUser("asha.rao@example.test").isPresent());
  assertEquals("asha.rao@example.test",store.list("students","asha.rao@example.test",10,0).get(0).detail());
 }
 @Test void courseInsertKeepsCapacityContinuity() throws Exception {
  store.save("courses",0,"Backend Fundamentals","JAVA",1L);
  try(var c=DriverManager.getConnection(url,"sa","");var s=c.createStatement();var r=s.executeQuery("SELECT capacity,seats_taken FROM courses")){assertTrue(r.next());assertEquals(30,r.getInt(1));assertEquals(0,r.getInt(2));}
 }
}
