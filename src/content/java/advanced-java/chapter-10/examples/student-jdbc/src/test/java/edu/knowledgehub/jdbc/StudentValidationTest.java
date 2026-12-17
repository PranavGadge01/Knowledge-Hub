package edu.knowledgehub.jdbc;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertThrows;
class StudentValidationTest {
    @Test void blankNameIsRejected() { assertThrows(IllegalArgumentException.class, () -> StudentService.validate(new StudentInput(" ", "a@example.edu", 1))); }
    @Test void malformedEmailIsRejected() { assertThrows(IllegalArgumentException.class, () -> StudentService.validate(new StudentInput("Asha", "not-an-email", 1))); }
    @Test void invalidDepartmentIsRejected() { assertThrows(IllegalArgumentException.class, () -> StudentService.validate(new StudentInput("Asha", "a@example.edu", 0))); }
}
