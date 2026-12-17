package edu.knowledgehub.student;
import edu.knowledgehub.student.config.HibernateBootstrap;
import edu.knowledgehub.student.dao.HibernateStore;
import edu.knowledgehub.student.entity.*;
import org.h2.jdbcx.JdbcDataSource;
import org.hibernate.*;
import org.junit.jupiter.api.*;
import jakarta.persistence.OptimisticLockException;
import java.sql.SQLException;
import java.time.LocalDate;
import static org.junit.jupiter.api.Assertions.*;

class HibernateStoreTest {
 SessionFactory factory; HibernateStore store;
 @BeforeEach void setup(){JdbcDataSource ds=new JdbcDataSource();ds.setURL("jdbc:h2:mem:"+java.util.UUID.randomUUID()+";MODE=MySQL;DB_CLOSE_DELAY=-1");factory=HibernateBootstrap.build(ds,"create-drop");store=new HibernateStore(factory);try(Session s=factory.openSession()){var tx=s.beginTransaction();s.persist(new Department("Default","DEFAULT"));tx.commit();}}
 @AfterEach void close(){factory.close();}
 @Test void crudAndProjectionKeepWebContract()throws Exception {
  store.save("departments",0,"Computing","CS",null);long dep=store.list("departments","",10,0).get(0).id();
  store.save("students",0,"Pranav","p@example.test",dep);long id=store.list("students","Pranav",10,0).get(0).id();
  assertEquals(dep,store.list("students","",10,0).get(0).parentId());
  store.save("students",id,"Updated","p@example.test",dep);assertEquals(1,store.count("students","Updated"));
  store.save("courses",0,"Java","JAVA",dep);assertEquals(1,store.list("courses","JAVA",10,0).size());
  store.delete("students",id);assertEquals(0,store.count("students",""));
 }
 @Test void registrationRollsBackBothRowsOnStudentConflict()throws Exception {
  store.save("students",0,"Existing","same@example.test",1L);
  assertThrows(SQLException.class,()->store.register("Duplicate","same@example.test","hash"));
  assertTrue(store.findUser("same@example.test").isEmpty());assertEquals(1,store.count("students",""));
 }
 @Test void identityMergeAndDirtyChecking()throws Exception {
  long id; Student detached;
  try(Session s=factory.openSession()){var tx=s.beginTransaction();var student=new Student("Old","one@example.test");student.setDepartment(s.find(Department.class,1L));s.persist(student);tx.commit();id=student.getId();assertSame(student,s.find(Student.class,id));detached=student;}
  detached.rename("Copied","one@example.test");
  try(Session s=factory.openSession()){var tx=s.beginTransaction();Student managed=s.merge(detached);assertNotSame(detached,managed);detached.rename("Not tracked","one@example.test");tx.commit();}
  assertEquals("Copied",store.list("students","",10,0).get(0).name());
 }
 @Test void flushedChangesCanRollBack()throws Exception {
  store.save("students",0,"Old","one@example.test",1L);long id=store.list("students","",10,0).get(0).id();
  Student edited;try(Session s=factory.openSession()){var tx=s.beginTransaction();edited=s.find(Student.class,id);edited.rename("New","one@example.test");s.flush();tx.rollback();}
  assertEquals("New",edited.getName());assertEquals("Old",store.list("students","",10,0).get(0).name());
 }
 @Test void relationshipAndAssociationEntityPersist() {
  try(Session s=factory.openSession()){var tx=s.beginTransaction();var dep=new Department("Computing","CS");var st=new Student("Asha","a@example.test");dep.addStudent(st);var course=new Course("Java","JAVA");course.setDepartment(dep);s.persist(dep);s.persist(st);s.persist(course);var enrollment=new Enrollment(st,course,LocalDate.of(2026,12,15));enrollment.grade(90);s.persist(enrollment);tx.commit();}
  try(Session s=factory.openSession()){var tx=s.beginTransaction();var rows=s.createQuery("select e from Enrollment e join fetch e.student join fetch e.course",Enrollment.class).getResultList();assertEquals(1,rows.size());assertEquals("Asha",rows.get(0).getStudent().getName());assertEquals(90,rows.get(0).getGrade());tx.commit();}
 }
 @Test void optimisticConflictPreventsSilentOverwrite()throws Exception {
  store.save("students",0,"Old","o@example.test",1L);long id=store.list("students","",10,0).get(0).id();
  try(Session a=factory.openSession();Session b=factory.openSession()){var ta=a.beginTransaction();var tb=b.beginTransaction();var sa=a.find(Student.class,id);var sb=b.find(Student.class,id);sa.rename("First","o@example.test");ta.commit();sb.rename("Second","o@example.test");assertThrows(OptimisticLockException.class,tb::commit);if(tb.isActive())tb.rollback();}
  assertEquals("First",store.list("students","",10,0).get(0).name());
 }
 @Test void allowlistRejectsArbitraryQueryNames(){assertThrows(IllegalArgumentException.class,()->store.list("Student where 1=1","",10,0));}
}
