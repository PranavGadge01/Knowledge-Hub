package edu.knowledgehub.jdbc;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
public final class StudentService {
    private final StudentDao dao;
    public StudentService(StudentDao dao) { this.dao = dao; }
    public Student add(StudentInput input) throws SQLException { validate(input); return dao.insert(clean(input)); }
    public Optional<Student> find(long id) throws SQLException { positive(id); return dao.findById(id); }
    public List<Student> list() throws SQLException { return dao.findAll(); }
    public List<Student> search(String name) throws SQLException { return dao.searchByName(name == null ? "" : name.trim()); }
    public boolean update(long id, StudentInput input) throws SQLException { positive(id); validate(input); return dao.update(id, clean(input)); }
    public boolean delete(long id) throws SQLException { positive(id); return dao.delete(id); }
    static void validate(StudentInput input) {
        if (input == null || input.name() == null || input.name().isBlank() || input.name().trim().length() > 120) throw new IllegalArgumentException("Name must contain 1–120 characters");
        if (input.email() == null || !input.email().matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+") || input.email().length() > 254) throw new IllegalArgumentException("A basic email value is required");
        positive(input.departmentId());
    }
    private static void positive(long id) { if (id <= 0) throw new IllegalArgumentException("ID must be positive"); }
    private static StudentInput clean(StudentInput value) { return new StudentInput(value.name().trim(), value.email().trim(), value.departmentId()); }
}
