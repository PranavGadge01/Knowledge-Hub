package edu.knowledgehub.student.config;
import edu.knowledgehub.student.entity.*;
import org.hibernate.*;
import org.hibernate.cfg.Configuration;
import javax.sql.DataSource;
public final class HibernateBootstrap {
 private HibernateBootstrap(){}
 public static SessionFactory build(DataSource source,String schemaAction){
  Configuration c=new Configuration();
  c.getProperties().put("hibernate.connection.datasource",source);
  c.setProperty("hibernate.hbm2ddl.auto",schemaAction);
  c.setProperty("hibernate.jdbc.batch_size","25");
  c.setProperty("hibernate.order_inserts","true");
  c.setProperty("hibernate.show_sql","false");
  c.addAnnotatedClass(Student.class).addAnnotatedClass(Department.class).addAnnotatedClass(Course.class).addAnnotatedClass(Account.class).addAnnotatedClass(Enrollment.class);
  return c.buildSessionFactory();
 }
}
