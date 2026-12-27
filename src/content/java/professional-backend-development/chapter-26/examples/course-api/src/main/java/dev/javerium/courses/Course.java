package dev.javerium.courses;

import jakarta.persistence.*;

@Entity
@Table(name = "course")
class Course {
    @Id private Long id;
    @Column(length = 80, nullable = false) private String name;
    @Column(nullable = false) private int duration;

    protected Course() {}
    CourseData snapshot() { return new CourseData(id, name, duration); }
    void revise(CourseData data) {
        name = data.name().strip();
        duration = data.duration();
    }
}
