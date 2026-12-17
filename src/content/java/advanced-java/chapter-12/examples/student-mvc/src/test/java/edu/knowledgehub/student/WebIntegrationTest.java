package edu.knowledgehub.student;
import edu.knowledgehub.student.controller.AuthController;
import edu.knowledgehub.student.controller.StudentController;
import edu.knowledgehub.student.dao.JdbcStore;
import edu.knowledgehub.student.filter.AccessFilter;
import edu.knowledgehub.student.filter.EncodingFilter;
import edu.knowledgehub.student.service.StudentService;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.apache.catalina.Context;
import org.apache.catalina.startup.Tomcat;
import org.apache.tomcat.util.descriptor.web.FilterDef;
import org.apache.tomcat.util.descriptor.web.FilterMap;
import org.junit.jupiter.api.*;
import java.net.*;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.sql.*;
import static org.junit.jupiter.api.Assertions.*;
class WebIntegrationTest {
 private Tomcat tomcat;private HttpClient client;private String base;
 @BeforeEach void start() throws Exception {
  String jdbc="jdbc:h2:mem:web"+System.nanoTime()+";MODE=MySQL;DB_CLOSE_DELAY=-1";
  try(var c=DriverManager.getConnection(jdbc,"sa","");var s=c.createStatement()){
   s.execute("CREATE TABLE departments(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(100) NOT NULL UNIQUE,code VARCHAR(40) NOT NULL UNIQUE)");
   s.execute("CREATE TABLE students(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(120) NOT NULL,email VARCHAR(254) NOT NULL UNIQUE,department_id BIGINT NOT NULL REFERENCES departments(id))");
   s.execute("CREATE TABLE courses(id BIGINT PRIMARY KEY AUTO_INCREMENT,name VARCHAR(160) NOT NULL,code VARCHAR(20) NOT NULL UNIQUE,department_id BIGINT REFERENCES departments(id),capacity INT NOT NULL,seats_taken INT NOT NULL)");
   s.execute("CREATE TABLE users(id BIGINT PRIMARY KEY AUTO_INCREMENT,email VARCHAR(254) UNIQUE,password_hash VARCHAR(400),role VARCHAR(16))");
   s.execute("INSERT INTO departments(id,name,code) VALUES(1,'Computing','CS')");
  }
  var service=new StudentService(new JdbcStore(jdbc,"sa",""));
  tomcat=new Tomcat();tomcat.setBaseDir(Files.createTempDirectory("student-mvc-tomcat").toString());tomcat.setPort(0);tomcat.getConnector();
  String webapp="C:/Users/prana/Documents/Apps/ChatGPT/knowledgehub/src/content/java/advanced-java/chapter-12/examples/student-mvc/src/main/webapp";
  Context context=tomcat.addContext("/student-mvc",webapp);context.setParentClassLoader(getClass().getClassLoader());context.getServletContext().setAttribute("studentService",service);
  Tomcat.addServlet(context,"auth",new AuthController());context.addServletMappingDecoded("/login","auth");context.addServletMappingDecoded("/register","auth");context.addServletMappingDecoded("/logout","auth");
  Tomcat.addServlet(context,"student",new StudentController());context.addServletMappingDecoded("/app/*","student");
  Tomcat.addServlet(context,"test-session",new SessionSeed());context.addServletMappingDecoded("/test/session","test-session");
  addFilter(context,"encoding",new EncodingFilter(),"/*");addFilter(context,"access",new AccessFilter(),"/app/*");
  tomcat.start();base="http://127.0.0.1:"+tomcat.getConnector().getLocalPort()+"/student-mvc";
  client=HttpClient.newBuilder().cookieHandler(new CookieManager(null,CookiePolicy.ACCEPT_ALL)).followRedirects(HttpClient.Redirect.NEVER).build();
 }
 private static void addFilter(Context c,String name,Filter filter,String pattern){FilterDef d=new FilterDef();d.setFilterName(name);d.setFilter(filter);c.addFilterDef(d);FilterMap m=new FilterMap();m.setFilterName(name);m.addURLPattern(pattern);c.addFilterMap(m);}
 @AfterEach void stop() throws Exception {if(tomcat!=null){tomcat.stop();tomcat.destroy();}}
 private HttpResponse<String> get(String path)throws Exception{return client.send(HttpRequest.newBuilder(URI.create(base+path)).GET().build(),HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));}
 @Test void realContainerRedirectsAnonymousAndRejectsStudentAdminRoute()throws Exception{
  var anonymous=get("/app/students");assertEquals(302,anonymous.statusCode());assertTrue(anonymous.headers().firstValue("Location").orElseThrow().endsWith("/login"));
  assertEquals(200,get("/test/session?role=STUDENT").statusCode());var student=get("/app/students");assertEquals(403,student.statusCode());assertEquals("nosniff",student.headers().firstValue("X-Content-Type-Options").orElseThrow());
 }
 @Test void authenticatedAdminReachesControllerAndLogoutIsPostOnly()throws Exception{
  get("/test/session?role=ADMIN");assertEquals(404,get("/app/not-a-resource").statusCode());assertEquals(405,get("/logout").statusCode());
 }
 @Test void loginMutationWithoutCsrfIsRejectedByController()throws Exception{
  var request=HttpRequest.newBuilder(URI.create(base+"/login")).header("Content-Type","application/x-www-form-urlencoded").POST(HttpRequest.BodyPublishers.ofString("email=admin%40example.test&password=long-password-example")).build();
  assertEquals(403,client.send(request,HttpResponse.BodyHandlers.ofString()).statusCode());
 }
 public static final class SessionSeed extends HttpServlet {protected void doGet(HttpServletRequest request,HttpServletResponse response)throws java.io.IOException{HttpSession s=request.getSession();s.setAttribute("userId",1L);s.setAttribute("role",request.getParameter("role"));response.getWriter().print("ok");}}
}
