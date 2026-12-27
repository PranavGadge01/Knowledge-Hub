package dev.javerium.catalog;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class Catalog {
    public static void main(String[] args) { SpringApplication.run(Catalog.class, args); }
}

@RestController
class CourseLookup {
    private final JdbcTemplate db;

    CourseLookup(JdbcTemplate db) { this.db = db; }

    record Course(long id, String name, int duration) {}

    @GetMapping("/courses/{id}")
    ResponseEntity<Course> get(@PathVariable long id) {
        var rows = db.query("select id, name, duration from course where id = ?",
            (r, i) -> new Course(r.getLong(1), r.getString(2), r.getInt(3)), id);
        return ResponseEntity.of(rows.stream().findFirst());
    }
}
