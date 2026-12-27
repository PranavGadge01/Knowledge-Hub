package dev.javerium.courses;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
class CourseDao {
    private final JdbcTemplate jdbc;
    CourseDao(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    int createCourse(CourseData course) {
        return jdbc.update("insert into course(id, name, duration) values (?, ?, ?)",
                course.id(), course.name().strip(), course.duration());
    }

    Optional<CourseData> find(long id) {
        return jdbc.query("select id, name, duration from course where id = ?",
                (rs, i) -> new CourseData(rs.getLong("id"), rs.getString("name"),
                        rs.getInt("duration")), id).stream().findFirst();
    }
}
