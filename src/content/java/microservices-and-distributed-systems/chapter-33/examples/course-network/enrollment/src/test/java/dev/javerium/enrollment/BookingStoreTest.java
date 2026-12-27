package dev.javerium.enrollment;

import static org.junit.jupiter.api.Assertions.*;
import com.sun.net.httpserver.HttpServer;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

@SpringBootTest(properties = "catalog.password=unused-test-value")
class BookingStoreTest {
    @Autowired BookingStore store;
    @Autowired JdbcTemplate db;

    @Test void failedEventRollsBackTheSeat() {
        var bad = UUID.randomUUID();
        db.update("insert into outbox values (?, 'TestOnly', 1)", bad);
        assertThrows(DuplicateKeyException.class, () -> store.reserve(bad, 1, "Spring"));
        assertTrue(store.lookup(bad).isEmpty());
        assertEquals(1, db.queryForObject("select remaining from capacity where course_id=1", Integer.class));

        var good = UUID.randomUUID();
        assertEquals(201, store.reserve(good, 1, "Spring").getStatusCode().value());
        assertEquals(1, db.queryForObject("select count(*) from outbox where event_id=?", Integer.class, good));
    }

    @Test void slowCatalog() throws Exception {
        var stub = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        stub.createContext("/courses/2", exchange -> {
            try (exchange) {
                try { Thread.sleep(500); }
                catch (InterruptedException ex) { Thread.currentThread().interrupt(); return; }
                var body = "{\"id\":2,\"name\":\"Java\",\"duration\":30}".getBytes(StandardCharsets.UTF_8);
                exchange.getResponseHeaders().set("Content-Type", "application/json");
                exchange.sendResponseHeaders(200, body.length);
                exchange.getResponseBody().write(body);
            }
        });
        stub.start();
        try {
            var origin = "http://127.0.0.1:" + stub.getAddress().getPort();
            var shortWait = client(origin, 400);
            var longWait = client(origin, 1500);
            var first = UUID.randomUUID();
            var second = UUID.randomUUID();
            var failure = assertThrows(ResponseStatusException.class, () -> shortWait.enroll(2, first));
            assertEquals(503, failure.getStatusCode().value());
            assertTrue(store.lookup(first).isEmpty());
            assertEquals(201, longWait.enroll(2, second).getStatusCode().value());
            assertEquals("Java", store.lookup(second).orElseThrow().title());
        } finally {
            stub.stop(0);
        }
    }

    private EnrollmentApi client(String origin, int timeoutMs) {
        // A proxied @Configuration instance would return the singleton application client.
        RestClient lookup = new Enrollment().catalog(RestClient.builder(), origin,
            UUID.randomUUID().toString(), Duration.ofMillis(timeoutMs));
        return new EnrollmentApi(lookup, store);
    }
}
