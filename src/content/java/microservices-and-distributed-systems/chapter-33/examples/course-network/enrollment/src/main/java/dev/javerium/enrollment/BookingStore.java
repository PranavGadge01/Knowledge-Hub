package dev.javerium.enrollment;

import java.util.Optional;
import java.util.UUID;
import java.net.URI;
import org.springframework.http.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

record Booking(UUID key, long courseId, String title) {}

@Service
class BookingStore {
    private final JdbcTemplate db;

    BookingStore(JdbcTemplate db) { this.db = db; }

    Optional<Booking> lookup(UUID key) {
        return db.query("select course_id, title from booking where request_id = ?",
            (rs, i) -> new Booking(key, rs.getLong(1), rs.getString(2)), key).stream().findFirst();
    }

    ResponseEntity<Booking> replay(Booking existing, long courseId) {
        if (existing.courseId() != courseId) throw new ResponseStatusException(HttpStatus.CONFLICT);
        return ResponseEntity.ok(existing);
    }

    @Transactional
    public ResponseEntity<Booking> reserve(UUID key, long courseId, String title) {
        var seats = db.queryForList("select remaining from capacity where course_id = ? for update",
            Integer.class, courseId);
        var existing = lookup(key);
        if (existing.isPresent()) return replay(existing.get(), courseId);
        if (seats.isEmpty() || seats.get(0) == 0) throw new ResponseStatusException(HttpStatus.CONFLICT);
        db.update("update capacity set remaining = remaining - 1 where course_id = ?", courseId);
        db.update("insert into booking values (?, ?, ?)", key, courseId, title);
        db.update("insert into outbox values (?, 'SeatReserved', ?)", key, courseId);
        return ResponseEntity.created(URI.create("/enrollments/" + key))
            .body(new Booking(key, courseId, title));
    }
}

@RestControllerAdvice
class Conflicts {
    @ExceptionHandler(org.springframework.dao.DuplicateKeyException.class)
    ResponseEntity<Void> competingRequest() {
        return ResponseEntity.status(HttpStatus.CONFLICT).build();
    }
}
