package dev.javerium.courses;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import java.net.CookieManager;
import java.net.URI;
import java.net.http.*;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
                properties = {"EDITOR_PASSWORD=local-http-test", "spring.datasource.url=jdbc:h2:mem:http"})
class CourseHttpTest {
    @LocalServerPort int port;
    @Autowired ObjectMapper mapper;

    @Test void challengeAndCsrfOverRealHttp() throws Exception {
        var client = HttpClient.newBuilder().cookieHandler(new CookieManager()).build();
        var root = URI.create("http://127.0.0.1:" + port);
        var auth = "Basic " + Base64.getEncoder().encodeToString(
                "editor:local-http-test".getBytes(StandardCharsets.UTF_8));
        var text = HttpResponse.BodyHandlers.ofString();
        var courses = HttpRequest.newBuilder(root.resolve("/courses"));
        assertEquals(401, client.send(courses.GET().build(), text).statusCode());
        var post = courses.header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(CourseApiTest.SPRING));
        assertEquals(403, client.send(post.build(), text).statusCode());

        var getToken = HttpRequest.newBuilder(root.resolve("/csrf")).header("Authorization", auth).build();
        var response = client.send(getToken, text);
        assertEquals(200, response.statusCode());
        var csrf = mapper.readTree(response.body());
        post.header("Authorization", auth);
        assertEquals(403, client.send(post.build(), text).statusCode());
        post.header(csrf.get("headerName").asText(), csrf.get("token").asText());
        var saved = client.send(post.build(), text);
        assertEquals(201, saved.statusCode(), saved.body());
        assertEquals("/courses/1", saved.headers().firstValue("Location").orElseThrow());
        assertEquals(409, client.send(post.build(), text).statusCode());
    }
}
