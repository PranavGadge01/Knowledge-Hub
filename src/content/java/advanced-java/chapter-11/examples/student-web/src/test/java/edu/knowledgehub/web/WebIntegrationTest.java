package edu.knowledgehub.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import edu.knowledgehub.jdbc.JdbcStudentDao;
import edu.knowledgehub.jdbc.StudentService;
import org.apache.catalina.Context;
import org.apache.catalina.startup.Tomcat;
import org.apache.tomcat.util.descriptor.web.FilterDef;
import org.apache.tomcat.util.descriptor.web.FilterMap;
import org.h2.jdbcx.JdbcDataSource;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.net.CookieManager;
import java.net.CookiePolicy;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.sql.Connection;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Pattern;
import static org.junit.jupiter.api.Assertions.*;

class WebIntegrationTest {
    private Tomcat tomcat;
    private HttpClient client;
    private String base;
    @BeforeEach void start() throws Exception {
        JdbcDataSource source = new JdbcDataSource();
        source.setURL("jdbc:h2:mem:web" + System.nanoTime() + ";MODE=MySQL;DB_CLOSE_DELAY=-1");
        try (Connection c = source.getConnection(); var s = c.createStatement()) {
            s.execute("CREATE TABLE departments(id BIGINT PRIMARY KEY, name VARCHAR(100) NOT NULL)");
            s.execute("CREATE TABLE students(id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(254) NOT NULL UNIQUE, department_id BIGINT NOT NULL REFERENCES departments(id))");
            s.execute("INSERT INTO departments VALUES(1,'Computing')");
        }
        tomcat = new Tomcat(); tomcat.setBaseDir(Files.createTempDirectory("student-web-tomcat").toString()); tomcat.setPort(0); tomcat.getConnector();
        Context context = tomcat.addContext("/student-app", Files.createTempDirectory("student-web-docbase").toString());
        context.getServletContext().setAttribute(AppListener.SERVICE, new StudentService(new JdbcStudentDao(source)));
        servlet(context, "students", new StudentServlet(), "/students/*");
        servlet(context, "json", new StudentJsonServlet(), "/api/students");
        servlet(context, "hello", new HelloServlet(), "/hello");
        servlet(context, "lifecycle", new LifecycleServlet(), "/lifecycle");
        servlet(context, "first", new FirstServlet(), "/dispatch/forward");
        context.addServletMappingDecoded("/dispatch/include", "first");
        servlet(context, "second", new SecondServlet(), "/dispatch/second");
        FilterDef filter = new FilterDef(); filter.setFilterName("policy"); filter.setFilter(new RequestPolicyFilter()); context.addFilterDef(filter);
        FilterMap mapping = new FilterMap(); mapping.setFilterName("policy"); mapping.addURLPattern("/*"); context.addFilterMap(mapping);
        tomcat.start();
        base = "http://127.0.0.1:" + tomcat.getConnector().getLocalPort() + "/student-app";
        client = HttpClient.newBuilder().cookieHandler(new CookieManager(null, CookiePolicy.ACCEPT_ALL)).followRedirects(HttpClient.Redirect.NEVER).build();
    }
    private static void servlet(Context context, String name, jakarta.servlet.http.HttpServlet servlet, String mapping) {
        Tomcat.addServlet(context, name, servlet).setLoadOnStartup(1); context.addServletMappingDecoded(mapping, name);
    }
    @AfterEach void stop() throws Exception { if (tomcat != null) { tomcat.stop(); tomcat.destroy(); } }
    private HttpResponse<String> get(String path) throws Exception { return client.send(HttpRequest.newBuilder(URI.create(base + path)).GET().build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8)); }
    private String token(String path) throws Exception {
        var result = get(path); assertEquals(200, result.statusCode());
        var matcher = Pattern.compile("name=\"csrf\" value=\"([^\"]+)\"").matcher(result.body());
        assertTrue(matcher.find()); return matcher.group(1);
    }
    private HttpResponse<String> post(String path, Map<String, String> values) throws Exception {
        String body = values.entrySet().stream().map(e -> URLEncoder.encode(e.getKey(), StandardCharsets.UTF_8) + "=" + URLEncoder.encode(e.getValue(), StandardCharsets.UTF_8)).collect(java.util.stream.Collectors.joining("&"));
        return client.send(HttpRequest.newBuilder(URI.create(base + path)).header("Content-Type", "application/x-www-form-urlencoded;charset=UTF-8").POST(HttpRequest.BodyPublishers.ofString(body)).build(), HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
    }
    private Map<String,String> input(String csrf, String name, String email) { Map<String,String> values = new LinkedHashMap<>(); values.put("csrf", csrf); values.put("name", name); values.put("email", email); values.put("departmentId", "1"); return values; }
    private String create(String name, String email) throws Exception {
        var created = post("/students", input(token("/students/new"), name, email));
        assertEquals(303, created.statusCode()); return created.headers().firstValue("Location").orElseThrow().substring("/student-app".length());
    }
    @Test void helloAndLifecycleUseRealContainerDispatch() throws Exception {
        var hello = get("/hello"); assertEquals(200, hello.statusCode()); assertTrue(hello.body().contains("Jakarta Servlet 6.1"));
        assertEquals("nosniff", hello.headers().firstValue("X-Content-Type-Options").orElseThrow());
        assertTrue(get("/lifecycle").body().contains("Request count: 1")); assertTrue(get("/lifecycle").body().contains("Request count: 2"));
    }
    @Test void createPersistsUtf8AndEscapesHtml() throws Exception {
        String path = create("आशा & <b>Ben</b> \"Q\"", "asha@example.test");
        var details = get(path); assertEquals(200, details.statusCode());
        assertTrue(details.body().contains("आशा &amp; &lt;b&gt;Ben&lt;/b&gt; &quot;Q&quot;")); assertFalse(details.body().contains("<b>Ben</b>"));
        assertTrue(get("/students?q=" + URLEncoder.encode("आशा", StandardCharsets.UTF_8)).body().contains("asha@example.test"));
    }
    @Test void updateDeleteAndMissingRowsHaveExplicitOutcomes() throws Exception {
        String path = create("Asha", "a@example.test");
        var updated = post(path + "/edit", input(token(path + "/edit"), "Ben", "ben@example.test")); assertEquals(303, updated.statusCode());
        assertTrue(get(path).body().contains("Ben"));
        var deleted = post(path + "/delete", Map.of("csrf", token(path))); assertEquals(303, deleted.statusCode());
        assertEquals(404, get(path).statusCode()); assertEquals(404, get("/students/99999").statusCode()); assertEquals(400, get("/students/NaN").statusCode());
    }
    @Test void validationAndCsrfRejectBeforeMutation() throws Exception {
        var json = client.send(HttpRequest.newBuilder(URI.create(base + "/students")).header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString("{\"name\":\"Asha\"}")).build(), HttpResponse.BodyHandlers.ofString());
        assertEquals(415, json.statusCode());
        assertEquals(403, post("/students", input("forged", "Asha", "a@example.test")).statusCode());
        String csrf = token("/students/new");
        assertEquals(400, post("/students", input(csrf, "  ", "a@example.test")).statusCode());
        assertEquals(400, post("/students", input(csrf, "Asha", "bad-email")).statusCode());
        assertTrue(get("/students").body().contains("0 result(s)"));
    }
    @Test void constraintsProducePublicConflictWithoutSql() throws Exception {
        create("Asha", "same@example.test");
        var duplicate = post("/students", input(token("/students/new"), "Ben", "same@example.test"));
        assertEquals(409, duplicate.statusCode()); assertFalse(duplicate.body().contains("INSERT INTO")); assertFalse(duplicate.body().contains("SQLException"));
    }
    @Test void jsonUsesSerializerAndSelectedFields() throws Exception {
        create("Asha \"quoted\"", "private@example.test"); var json = get("/api/students");
        assertEquals(200, json.statusCode()); assertTrue(json.headers().firstValue("Content-Type").orElseThrow().startsWith("application/json"));
        var node = new ObjectMapper().readTree(json.body()).get(0); assertEquals("Asha \"quoted\"", node.get("name").asText()); assertFalse(node.has("email"));
        assertEquals(405, post("/api/students", Map.of()).statusCode());
    }
    @Test void forwardAndIncludeProduceDifferentBodies() throws Exception {
        assertEquals("End of Servlet2", get("/dispatch/forward").body().trim());
        assertEquals("End of Servlet2\nEnd of Servlet1", get("/dispatch/include").body().replace("\r\n", "\n").trim());
    }
}
