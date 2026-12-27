package dev.javerium.enrollment;

import java.net.URI;
import java.time.Duration;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.http.*;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.*;
import org.springframework.web.server.ResponseStatusException;

@SpringBootApplication
public class Enrollment {
    public static void main(String[] args) { SpringApplication.run(Enrollment.class, args); }

    @Bean
    RestClient catalog(RestClient.Builder builder, @Value("${catalog.url}") String url,
                       @Value("${catalog.password}") String password,
                       @Value("${catalog.read-timeout}") Duration readTimeout) {
        var transport = new SimpleClientHttpRequestFactory();
        transport.setConnectTimeout(Duration.ofMillis(500));
        transport.setReadTimeout(readTimeout);
        return builder.baseUrl(url).requestFactory(transport)
            .defaultHeaders(h -> h.setBasicAuth("enrollment", password)).build();
    }
}

@RestController
@RequestMapping("/enrollments")
class EnrollmentApi {
    private final RestClient catalog;
    private final BookingStore store;

    EnrollmentApi(RestClient catalog, BookingStore store) {
        this.catalog = catalog;
        this.store = store;
    }

    record Course(long id, String name, int duration) {}

    @GetMapping("/{key}")
    ResponseEntity<Booking> read(@PathVariable UUID key) {
        return ResponseEntity.of(store.lookup(key));
    }

    @PostMapping("/{courseId}")
    ResponseEntity<Booking> enroll(@PathVariable long courseId,
                                   @RequestHeader("Idempotency-Key") UUID key) {
        var prior = store.lookup(key);
        if (prior.isPresent()) return store.replay(prior.get(), courseId);

        // The HTTP call must finish before acquiring a database lock.
        Course course;
        try {
            course = catalog.get().uri("/courses/{id}", courseId)
                .retrieve().body(Course.class);
        } catch (HttpClientErrorException.NotFound ex) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        } catch (RestClientException ex) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE);
        }
        if (course == null || course.id() != courseId || course.name() == null
            || course.name().length() > 80 || course.name().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY);
        }
        return store.reserve(key, courseId, course.name());
    }
}
