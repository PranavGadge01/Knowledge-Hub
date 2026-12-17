import java.util.ArrayList;
import java.util.List;
import java.util.Arrays;
import java.util.Objects;

// 1. Abstract parent class
abstract class Person {
    private final String name;

    protected Person(String name) {
        this.name = Objects.requireNonNull(name);

        if (name.isBlank()) {
            throw new IllegalArgumentException(
                "Blank name"
            );
        }
    }

    public final String getName() {
        return name;
    }

    public abstract String role();
}

// 2. Common grading contract
interface GradingPolicy {
    String grade(int[] marks);
}

// 3. Standard grading implementation
final class StandardGrading
        implements GradingPolicy {

    @Override
    public String grade(int[] marks) {
        for (int mark : marks) {
            if (mark < 40) {
                return "F";
            }
        }

        double average =
            Arrays.stream(marks)
                  .average()
                  .orElseThrow();

        if (average >= 90) return "A+";
        if (average >= 80) return "A";
        if (average >= 70) return "B";
        if (average >= 60) return "C";
        return "D";
    }
}

// 4. Immutable Result class
final class Result {
    private final int[] marks;

    Result(int[] marks) {
        Objects.requireNonNull(marks);
        this.marks = marks.clone();

        if (this.marks.length == 0) {
            throw new IllegalArgumentException(
                "No marks"
            );
        }

        for (int mark : this.marks) {
            if (mark < 0 || mark > 100) {
                throw new IllegalArgumentException(
                    "Invalid mark"
                );
            }
        }
    }

    double average() {
        long total = 0;
        for (int mark : marks) {
            total += mark;
        }
        return (double) total / marks.length;
    }

    String grade(GradingPolicy policy) {
        return policy.grade(marks.clone());
    }
}

// 5. Student inherits from Person
final class Student extends Person {
    private final int rollNumber;
    private final Result result;

    Student(
            int rollNumber,
            String name,
            int[] marks) {
        super(name);
        if (rollNumber <= 0) {
            throw new IllegalArgumentException(
                "Invalid roll"
            );
        }
        this.rollNumber = rollNumber;
        this.result = new Result(marks);
    }

    public int getRollNumber() {
        return rollNumber;
    }

    public double average() {
        return result.average();
    }

    public String grade(GradingPolicy policy) {
        return result.grade(policy);
    }

    @Override
    public String role() {
        return "Student";
    }
}

// 6. Classroom aggregates Student objects
final class Classroom {
    private final List<Student> students =
        new ArrayList<>();
    private final GradingPolicy policy;

    Classroom(GradingPolicy policy) {
        this.policy =
            Objects.requireNonNull(policy);
    }

    void add(Student student) {
        students.add(
            Objects.requireNonNull(student)
        );
    }

    void report() {
        for (Student s : students) {
            System.out.printf(
                java.util.Locale.ROOT,
                "%d %s | %.2f%% | %s%n",
                s.getRollNumber(),
                s.getName(),
                s.average(),
                s.grade(policy)
            );
        }
    }
}

// 7. Entry point
public class SchoolApp {
    public static void main(String[] args) {
        int[] marks = {85, 90, 76};
        Student amit =
            new Student(101, "Amit", marks);
        marks[0] = 0;

        Student neha =
            new Student(
                102,
                "Neha",
                new int[]{95, 35}
            );

        Classroom classroom =
            new Classroom(new StandardGrading());
        classroom.add(amit);
        classroom.add(neha);
        classroom.report();

        Person person = amit;
        System.out.println(person.role());
    }
}
