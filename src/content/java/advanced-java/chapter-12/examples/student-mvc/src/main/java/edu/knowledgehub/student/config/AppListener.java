package edu.knowledgehub.student.config;
import edu.knowledgehub.student.dao.JdbcStore;
import edu.knowledgehub.student.service.StudentService;
import jakarta.servlet.*;
public final class AppListener implements ServletContextListener {
 public void contextInitialized(ServletContextEvent event){
  String url=env("STUDENT_DB_URL"),user=env("STUDENT_DB_USER"),password=env("STUDENT_DB_PASSWORD");
  event.getServletContext().setAttribute("studentService",new StudentService(new JdbcStore(url,user,password)));
  event.getServletContext().log("Student application ready");
 }
 private static String env(String key){String v=System.getenv(key);if(v==null||v.isBlank())throw new IllegalStateException("Set environment variable "+key+" before starting Tomcat");return v;}
}
