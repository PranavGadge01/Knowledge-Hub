# Course API · Javerium Volume 4

Requires JDK 17 or newer and Maven 3.9. Run `mvn clean verify`. The tests supply an isolated password and rebuild a disposable H2 schema. No external service is required after downloading the dependencies.

For a local session, set EDITOR_PASSWORD to a new, disposable value in the environment, then run `mvn spring-boot:run`. The server binds to 127.0.0.1:8081. Never reuse credentials. HTTP Basic over cleartext is for loopback study only. Stop with Ctrl+C. The database disappears at shutdown.

In Postman use Basic Auth with username editor and your local password for each request. Send GET http://127.0.0.1:8081/csrf. Keep the session cookie and send the returned token under its headerName on each write. Get a new token after session expiry.

1. POST /courses with application/json and `{"id":1,"name":"Spring","duration":30}`. Expect 201 and Location /courses/1. Repeat to see 409.
2. GET /courses/1. GET /courses?term=pri&page=0&size=10. Page numbering starts at zero. Sizes are 1–50.
3. PUT /courses/1 with the same JSON and duration 45. The path and body IDs must match. Durations are hours from 1–720.
4. DELETE /courses/1 returns 204. GET /courses/1 now returns 404.

CourseController binds input, CourseService owns transactions, CourseDao performs explicit inserts and lookups, and CourseRepository handles search, updates and removal on the same table. Hibernate creates the table for this exercise. With a persistent database, use reviewed migrations. The tests supply a reader to verify role boundaries. Only the editor is provisioned at runtime. The hospital mappings, Spring Data JDBC alternative, identity provider and token discussions in the handbook are separate study examples.
