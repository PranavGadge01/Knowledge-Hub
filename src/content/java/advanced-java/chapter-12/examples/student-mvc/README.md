# Student Management: Servlet/JSP MVC stage

This separate Java project evolves the JDBC Student, Course and Department domain into a web application. The Knowledge Hub itself stays database-free.

## Setup

Use Java 17+, Maven 3.9+, MySQL 8.4+ and Tomcat 11 (Servlet 6.1 / Pages 4.0). When continuing Chapter 10, back up the local database and run migration-v12.sql once; for a new database run schema.sql in MySQL, then create a limited application user with SELECT, INSERT, UPDATE and DELETE on java_master_notes.*. Set STUDENT_DB_URL=jdbc:mysql://localhost:3306/java_master_notes, STUDENT_DB_USER and STUDENT_DB_PASSWORD in the process that starts Tomcat. Run `mvn clean package`, copy target/student-mvc.war into Tomcat webapps, then open http://localhost:8080/student-mvc/login.

Register an account (always STUDENT). Promote your chosen local account using the commented SQL in schema.sql; log out and in again. ADMIN users can create, update, delete, search and paginate students, courses and departments. A referenced department must be moved or its dependants deleted before removal. STUDENT users see their dashboard and receive 403 for management URLs.

## Collaboration between files

AppListener reads environment configuration and creates one stateless StudentService with JdbcStore. Controllers receive HTTP input; StudentService validates and hashes; Store defines persistence operations; JdbcStore uses parameterized SQL and closes each connection. Registration uses one database transaction to create both user and student. JSPs under WEB-INF cannot be requested directly. EL/JSTL and c:out encode rendered values. EncodingFilter runs before parameters are read and logs in finally; AccessFilter checks existing sessions and role. Successful mutation uses 303 Post/Redirect/Get; invalid input forwards the same request.

Passwords use PBKDF2-HMAC-SHA256 with a random 128-bit salt, 600,000 iterations and 256-bit output. Login rotates JSESSIONID and the CSRF token; session idle timeout is 30 minutes. Mutations and logout require POST plus a random synchronizer token. Cookies are HttpOnly; Tomcat context.xml sets SameSite=Lax. For HTTPS add `<secure>true</secure>` inside web.xml cookie-config. The HTTP teaching setup omits it to permit local testing. A public deployment also needs HTTPS, authentication throttling, monitoring, reviewed credential recovery and a production DataSource/pool. Never share a Connection in a servlet field.

No schema changes happen automatically. SQL errors are logged server-side while views show a generic message. Resource table names come only from a fixed allowlist; values are parameters.

## Reproducible smoke checks

Register an email with an apostrophe. Register it again and verify a handled duplicate error. Compare the session ID before and after login. Request `/app/students` as student: expect 403. Submit a missing/wrong CSRF token: expect 403. GET `/logout`: expect 405. Invalidate the session and request a protected page: expect a login redirect. Enter `<script>` in a name and verify literal text. Create more than ten rows and test pagination/search preservation. Stop MySQL and confirm the page does not reveal credentials or SQL.

Build verification and live MySQL/Tomcat testing are recorded separately in the chapter audit.

Migration retains existing 254-character emails without truncation, enrollment rows, course capacity/seats_taken and student departments. Existing courses.title becomes courses.name; generated department codes may be edited later. New courses start with capacity 30 and seats_taken 0. New registered students join default department ID 1; choose departments in admin management. Course capacity/enrollment rules remain managed by the Chapter 10 transaction stage until the next dedicated enrollment UI. Use the seeded default department or change this registration policy deliberately.
