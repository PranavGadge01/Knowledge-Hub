package dev.javerium.courses;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;

@RestController
@RequestMapping("/courses")
class CourseController {
    private final CourseService service;

    CourseController(CourseService service) { this.service = service; }

    @PostMapping
    ResponseEntity<CourseData> add(@Valid @RequestBody CourseData input) {
        var saved = service.create(input);
        return ResponseEntity.created(URI.create("/courses/" + saved.id())).body(saved);
    }

    @GetMapping("/{id}")
    CourseData get(@PathVariable @Positive long id) { return service.get(id); }

    @GetMapping
    Results list(@RequestParam(defaultValue = "") String term,
                 @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
                 @RequestParam(defaultValue = "10") @Min(1) @Max(50) int size) {
        return service.list(term, page, size);
    }

    @PutMapping("/{id}")
    CourseData edit(@PathVariable @Positive long id, @Valid @RequestBody CourseData input) {
        return service.edit(id, input);
    }

    @DeleteMapping("/{id}")
    ResponseEntity<Void> delete(@PathVariable @Positive long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
