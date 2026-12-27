package dev.javerium;

import static org.junit.jupiter.api.Assertions.*;
import java.io.*;
import java.net.*;
import java.net.http.*;
import java.nio.file.*;
import java.time.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.regex.*;
import org.junit.jupiter.api.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class NetworkIT {
    private static final String password = UUID.randomUUID().toString();
    private static final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(3)).build();
    private static final UUID key = UUID.randomUUID();
    private static Node catalog, enrollment;

    record Node(Process process, String origin) implements AutoCloseable {
        static Node start(String module, String... args) throws Exception {
            String java = System.getProperty("os.name").startsWith("Windows") ? "java.exe" : "java";
            var cmd = new ArrayList<>(List.of(Path.of(System.getProperty("java.home"), "bin", java).toString(),
                "-jar", "../" + module + "/target/" + module + "-1.0.0.jar", "--server.port=0"));
            cmd.addAll(Arrays.asList(args));
            var pb = new ProcessBuilder(cmd);
            pb.environment().put("CATALOG_PASSWORD", password);
            var log = Path.of("target", module + ".log");
            Files.deleteIfExists(log);
            var process = pb.redirectErrorStream(true).redirectOutput(log.toFile()).start();
            var port = Pattern.compile("Tomcat started on port (\\d+)");
            try {
                for (int i = 0; i < 900 && process.isAlive(); i++) {
                    var match = port.matcher(Files.readString(log));
                    if (match.find()) return new Node(process, "http://127.0.0.1:" + match.group(1));
                    Thread.sleep(200);
                }
                throw new IllegalStateException("Could not start " + module + ". Check " + log);
            } catch (Exception failure) {
                process.destroyForcibly();
                throw failure;
            }
        }

        public void close() throws InterruptedException {
            process.destroy();
            if (!process.waitFor(10, TimeUnit.SECONDS)) process.destroyForcibly().waitFor();
        }
    }

    @BeforeAll static void start() throws Exception {
        catalog = Node.start("catalog");
        enrollment = Node.start("enrollment", "--catalog.url=" + catalog.origin(),
                                "--catalog.read-timeout=10s");
    }

    @AfterAll static void stop() throws Exception {
        try { if (enrollment != null) enrollment.close(); }
        finally { if (catalog != null) catalog.close(); }
    }

    static HttpResponse<String> get(Node service, String path) throws Exception {
        return http.send(HttpRequest.newBuilder(URI.create(service.origin() + path))
            .timeout(Duration.ofSeconds(30)).header("Accept","application/json").build(),
            HttpResponse.BodyHandlers.ofString());
    }

    static CompletableFuture<HttpResponse<String>> post(long course, UUID id) {
        return http.sendAsync(HttpRequest.newBuilder(URI.create(enrollment.origin() + "/enrollments/" + course))
            .timeout(Duration.ofSeconds(30)).header("Idempotency-Key", id.toString())
            .POST(HttpRequest.BodyPublishers.noBody()).build(), HttpResponse.BodyHandlers.ofString());
    }

    @Test @Order(1) void verifyBoundary() throws Exception {
        assertEquals(401, get(catalog, "/courses/1").statusCode());
        assertEquals(200, get(enrollment, "/actuator/health").statusCode());
        assertEquals(404, post(99, key).get().statusCode());
        assertEquals(404, get(enrollment, "/enrollments/" + key).statusCode());
    }

    @Test @Order(2) void deduplicate() throws Exception {
        var a = post(2, key);
        var b = post(2, key);
        var first = a.get().statusCode() == 201 ? a.get() : b.get();
        var second = a.get().statusCode() == 201 ? b.get() : a.get();
        assertEquals(201, first.statusCode(), first.body());
        assertEquals("/enrollments/" + key, first.headers().firstValue("Location").orElseThrow());
        assertEquals(200, second.statusCode());
        assertEquals(first.body(), second.body());
        assertEquals(409, post(1, key).get().statusCode());
        assertEquals(201, post(2, UUID.randomUUID()).get().statusCode());
    }

    @Test @Order(3) void raceForLastSeat() throws Exception {
        var a = post(1, UUID.randomUUID());
        var b = post(1, UUID.randomUUID());
        var results = new ArrayList<>(List.of(a.get().statusCode(), b.get().statusCode()));
        Collections.sort(results);
        assertEquals(List.of(201,409), results);
    }

    @Test @Order(4) void outagePreservesPriorResults() throws Exception {
        catalog.close();
        assertEquals(200, get(enrollment, "/actuator/health/readiness").statusCode());
        assertEquals(200, get(enrollment, "/enrollments/" + key).statusCode());
        assertEquals(200, post(2, key).get().statusCode());
        var fresh = UUID.randomUUID();
        assertEquals(503, post(2, fresh).get().statusCode());
        assertEquals(404, get(enrollment, "/enrollments/" + fresh).statusCode());
    }
}
