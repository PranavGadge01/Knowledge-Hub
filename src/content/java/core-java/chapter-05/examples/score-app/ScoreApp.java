import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.function.Function;
public class ScoreApp {

    // 1. Immutable student data

    record StudentScore(String name, Integer marks) {

        StudentScore {

            Objects.requireNonNull(name);
            Objects.requireNonNull(marks);

            if (name.isBlank()
                    || marks < 0
                    || marks > 100) {

                throw new IllegalArgumentException(
                    "Invalid score"
                );
            }
        }
    }

    // 2. Generic reusable repository

    static final class Repository<T> {

        private final List<T> items =
            new ArrayList<>();

        void add(T item) {

            items.add(
                Objects.requireNonNull(item)
            );
        }

        List<T> all() {

            return List.copyOf(items);
        }
    }

    // 3. Convert text into a typed object

    static StudentScore parse(String line) {

        String[] fields = line.split(",", -1);

        if (fields.length != 2) {

            throw new IllegalArgumentException(
                "Expected name,marks"
            );
        }

        return new StudentScore(
            fields[0].strip(),
            Integer.valueOf(fields[1].strip())
        );
    }

    // 4. Generic transformation utility

    static <T, R> List<R> map(
            List<? extends T> source,
            Function<? super T, ? extends R> mapper) {

        List<R> result = new ArrayList<>();

        for (T item : source) {

            result.add(mapper.apply(item));
        }

        return result;
    }

    // 5. Bounded numeric calculation

    static double average(
            List<? extends Number> values) {
        if (values.isEmpty()) {

            throw new IllegalArgumentException(
                "No scores"
            );
        }

        double total = 0;

        for (Number value : values) {

            total += value.doubleValue();
        }

        return total / values.size();
    }

    // 6. Efficient report construction

    static String report(
            List<StudentScore> scores) {

        StringBuilder out =
            new StringBuilder("STUDENT REPORT\n");

        for (StudentScore score : scores) {

            out.append(score.name())
               .append(": ")
               .append(score.marks())
               .append('\n');
        }

        List<Integer> marks =
            map(scores, StudentScore::marks);

        out.append(
            String.format(
                Locale.ROOT,
                "Average: %.2f%n",
                average(marks)
            )
        );

        return out.toString();
    }

    // 7. Application entry point

    public static void main(String[] args) {

        Repository<StudentScore> repository =
            new Repository<>();

        for (String line : List.of(
                " Amit,85",
                "Neha,90",
                "Rahul,76",
                "Invalid,xyz",
                "Missing,")) {

            try {

                repository.add(parse(line));

            } catch (IllegalArgumentException e) {

                System.out.println(
                    "Rejected: " + line
                );
            }
        }

        System.out.print(
            report(repository.all())
        );
    }
}
