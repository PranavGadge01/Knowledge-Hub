package edu.knowledgehub.student.config;
import com.zaxxer.hikari.*;
import edu.knowledgehub.student.dao.HibernateStore;
import edu.knowledgehub.student.service.StudentService;
import jakarta.servlet.*;
import org.hibernate.SessionFactory;
public final class AppListener implements ServletContextListener {
 private HikariDataSource pool; private SessionFactory factory;
 public void contextInitialized(ServletContextEvent event){
  HikariConfig config=new HikariConfig();config.setJdbcUrl(env("STUDENT_DB_URL"));config.setUsername(env("STUDENT_DB_USER"));config.setPassword(env("STUDENT_DB_PASSWORD"));config.setMaximumPoolSize(5);config.setConnectionTimeout(10000);
  pool=new HikariDataSource(config);
  try{factory=HibernateBootstrap.build(pool,"validate");event.getServletContext().setAttribute("studentService",new StudentService(new HibernateStore(factory)));}
  catch(RuntimeException failure){pool.close();throw failure;}
 }
 public void contextDestroyed(ServletContextEvent event){try{if(factory!=null)factory.close();}finally{if(pool!=null)pool.close();}}
 private static String env(String key){String v=System.getenv(key);if(v==null||v.isBlank())throw new IllegalStateException("Set environment variable "+key+" before starting Tomcat");return v;}
}
