package dev.javerium.courses;

import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
class CourseService {
    private final CourseDao dao;
    private final CourseRepository courses;

    CourseService(CourseDao dao, CourseRepository courses) {
        this.dao = dao;
        this.courses = courses;
    }

    @Transactional
    public CourseData create(CourseData data) {
        if (dao.createCourse(data) != 1) throw new IllegalStateException("Unexpected row count");
        return get(data.id());
    }

    public CourseData get(long id) {
        return dao.find(id).orElseThrow(MissingCourse::new);
    }

    public Results list(String term, int page, int size) {
        var order = PageRequest.of(page, size, Sort.by("name", "id"));
        var rows = courses.findByNameContainingIgnoreCase(term, order);
        return new Results(rows.map(Course::snapshot).getContent(), rows.getTotalElements(), page);
    }

    @Transactional
    public CourseData edit(long id, CourseData data) {
        if (id != data.id()) throw new IllegalArgumentException();
        Course row = courses.findById(id).orElseThrow(MissingCourse::new);
        row.revise(data);
        return row.snapshot();
    }

    @Transactional
    public void delete(long id) {
        courses.delete(courses.findById(id).orElseThrow(MissingCourse::new));
    }
}

record Results(java.util.List<CourseData> items, long total, int page) {}
class MissingCourse extends RuntimeException {}
