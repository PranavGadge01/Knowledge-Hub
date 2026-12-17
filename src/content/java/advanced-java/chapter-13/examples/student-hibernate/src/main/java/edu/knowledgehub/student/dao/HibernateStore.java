package edu.knowledgehub.student.dao;
import edu.knowledgehub.student.entity.*;
import edu.knowledgehub.student.model.*;
import org.hibernate.*;
import java.sql.SQLException;
import java.util.*;
import java.util.function.Function;

/** Factory shared; Session/transaction owned by one method. DTOs cross the web boundary. */
public final class HibernateStore implements Store {
 private final SessionFactory factory;
 public HibernateStore(SessionFactory factory){this.factory=factory;}
 private <T>T unit(Function<Session,T> work)throws SQLException {
  try(Session session=factory.openSession()){
   Transaction tx=session.beginTransaction();
   try{T result=work.apply(session);tx.commit();return result;}
   catch(RuntimeException failure){try{if(tx.isActive())tx.rollback();}catch(RuntimeException rollback){failure.addSuppressed(rollback);}throw failure;}
  }catch(RuntimeException failure){throw new SQLException("Persistence operation failed; transaction rolled back",failure);}
 }
 private static String entity(String kind){return switch(kind){case "students"->"Student";case "courses"->"Course";case "departments"->"Department";default->throw new IllegalArgumentException("Unknown resource");};}
 private static String detail(String kind){return kind.equals("students")?"email":"code";}
 public Optional<User> findUser(String email)throws SQLException {return unit(s->s.createQuery("select a from Account a where a.email=:email",Account.class).setParameter("email",email).uniqueResultOptional().map(a->new User(a.getId(),a.getEmail(),a.getPasswordHash(),a.getRole())));}
 public void register(String name,String email,String hash)throws SQLException {unit(s->{Department defaultDepartment=s.find(Department.class,1L);if(defaultDepartment==null)throw new IllegalStateException("Seed default department 1 before registration");s.persist(new Account(email,hash));Student student=new Student(name,email);student.setDepartment(defaultDepartment);s.persist(student);return null;});}
 public List<Row> list(String kind,String query,int limit,int offset)throws SQLException {
  if(limit<1||limit>100||offset<0)throw new IllegalArgumentException("Invalid page");
  String type=entity(kind),d=detail(kind);
  return unit(s->{String parent=kind.equals("departments")?"null":"e.department.id";
   return s.createQuery("select new edu.knowledgehub.student.model.Row(e.id,e.name,e."+d+","+parent+") from "+type+" e where e.name like :q or e."+d+" like :q order by e.id",Row.class).setParameter("q","%"+query+"%").setFirstResult(offset).setMaxResults(limit).getResultList();});
 }
 public long count(String kind,String query)throws SQLException {String type=entity(kind),d=detail(kind);return unit(s->s.createQuery("select count(e) from "+type+" e where e.name like :q or e."+d+" like :q",Long.class).setParameter("q","%"+query+"%").getSingleResult());}
 public void save(String kind,long id,String name,String value,Long parent)throws SQLException {
  entity(kind);unit(s->{Department department=parent==null?null:s.find(Department.class,parent);if(parent!=null&&department==null)throw new IllegalArgumentException("Department no longer exists");
   switch(kind){
    case "students"->{Student e=id==0?new Student(name,value):s.find(Student.class,id);if(e==null)throw new IllegalArgumentException("Student no longer exists");e.rename(name,value);e.setDepartment(department);if(id==0)s.persist(e);}
    case "courses"->{Course e=id==0?new Course(name,value):s.find(Course.class,id);if(e==null)throw new IllegalArgumentException("Course no longer exists");e.rename(name,value);e.setDepartment(department);if(id==0)s.persist(e);}
    case "departments"->{Department e=id==0?new Department(name,value):s.find(Department.class,id);if(e==null)throw new IllegalArgumentException("Department no longer exists");e.rename(name,value);if(id==0)s.persist(e);}
    default->throw new IllegalArgumentException("Unknown resource");
   }return null;});
 }
 public void delete(String kind,long id)throws SQLException {String type=entity(kind);unit(s->{Object found=switch(type){case "Student"->s.find(Student.class,id);case "Course"->s.find(Course.class,id);default->s.find(Department.class,id);};if(found!=null)s.remove(found);return null;});}
}
