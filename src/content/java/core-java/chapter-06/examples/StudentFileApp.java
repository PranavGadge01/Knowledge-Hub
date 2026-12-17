import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.nio.file.AtomicMoveNotSupportedException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

/** Validates student rows and safely publishes a UTF-8 report. Java 17. */
public final class StudentFileApp {
    private StudentFileApp() { }

    public record Student(String name, int marks) { }

    public static final class InvalidRecordException extends Exception {
        private static final long serialVersionUID = 1L;
        InvalidRecordException(String message) { super(message); }
        InvalidRecordException(String message, Throwable cause) { super(message, cause); }
    }

    private record Result(List<Student> accepted, List<String> errors, long total) { }

    static Student parse(String line, int lineNumber) throws InvalidRecordException {
        String[] fields = line.split(",", -1);
        if (fields.length != 2) {
            throw new InvalidRecordException("Line " + lineNumber + ": expected name,marks");
        }
        String name = fields[0].strip();
        if (name.isEmpty()) {
            throw new InvalidRecordException("Line " + lineNumber + ": student name is required");
        }
        try {
            int marks = Integer.parseInt(fields[1].strip());
            if (marks < 0 || marks > 100) {
                throw new InvalidRecordException("Line " + lineNumber + ": marks must be from 0 to 100");
            }
            return new Student(name, marks);
        } catch (NumberFormatException ex) {
            throw new InvalidRecordException("Line " + lineNumber + ": marks must be an integer", ex);
        }
    }

    static Result readStudents(Path input) throws IOException {
        List<Student> accepted = new ArrayList<>();
        List<String> errors = new ArrayList<>();
        long total = 0;
        try (BufferedReader reader = Files.newBufferedReader(input, StandardCharsets.UTF_8)) {
            String line;
            int lineNumber = 0;
            while ((line = reader.readLine()) != null) {
                lineNumber++;
                if (line.isBlank()) continue;
                try {
                    Student student = parse(line, lineNumber);
                    accepted.add(student);
                    total += student.marks();
                } catch (InvalidRecordException ex) {
                    errors.add(ex.getMessage());
                }
            }
        }
        return new Result(List.copyOf(accepted), List.copyOf(errors), total);
    }

    static String createReport(Result result) {
        StringBuilder report = new StringBuilder("STUDENT REPORT\n");
        for (Student student : result.accepted()) {
            report.append(student.name()).append(": ").append(student.marks()).append('\n');
        }
        report.append("Accepted: ").append(result.accepted().size()).append('\n');
        report.append("Rejected: ").append(result.errors().size()).append('\n');
        String average = result.accepted().isEmpty() ? "N/A"
                : BigDecimal.valueOf(result.total())
                    .divide(BigDecimal.valueOf(result.accepted().size()), 2, RoundingMode.HALF_UP)
                    .toPlainString();
        report.append("Average: ").append(average).append('\n');
        return report.toString();
    }

    static void publish(Path destination, String report) throws IOException {
        Path absolute = destination.toAbsolutePath().normalize();
        Path parent = absolute.getParent();
        if (parent == null || !Files.isDirectory(parent)) {
            throw new IOException("Report parent directory must already exist: " + parent);
        }
        Path temporary = Files.createTempFile(parent, absolute.getFileName().toString(), ".tmp");
        boolean moved = false;
        try {
            try (BufferedWriter writer = Files.newBufferedWriter(temporary, StandardCharsets.UTF_8)) {
                writer.write(report);
            }
            try {
                Files.move(temporary, absolute, StandardCopyOption.ATOMIC_MOVE,
                        StandardCopyOption.REPLACE_EXISTING);
            } catch (AtomicMoveNotSupportedException ex) {
                // The fallback replaces the target but does not promise atomic publication.
                Files.move(temporary, absolute, StandardCopyOption.REPLACE_EXISTING);
            }
            moved = true;
        } finally {
            if (!moved) Files.deleteIfExists(temporary);
        }
    }

    public static void main(String[] args) {
        Path input = Path.of(args.length > 0 ? args[0] : "students.txt").toAbsolutePath().normalize();
        Path output = Path.of(args.length > 1 ? args[1] : "report.txt").toAbsolutePath().normalize();
        if (input.equals(output)) {
            System.err.println("Input and report paths must be different.");
            return;
        }
        try {
            Result result = readStudents(input);
            for (String error : result.errors()) System.err.println(error);
            String report = createReport(result);
            publish(output, report);
            System.out.print(report);
            System.out.println("Published report: " + output.getFileName());
        } catch (IOException ex) {
            System.err.println("StudentFileApp failed: " + ex.getMessage());
        }
    }
}
