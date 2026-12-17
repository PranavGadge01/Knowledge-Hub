import java.util.Scanner;

public class MarksReport {

    // Read and validate an integer
    static int readInt(
            Scanner input,
            String prompt,
            int min,
            int max) {
        while (true) {

            System.out.print(prompt);

            if (input.hasNextInt()) {

                int value = input.nextInt();

                if (value >= min && value <= max) {
                    return value;
                }

            } else if (input.hasNext()) {

                input.next();

            } else {

                throw new IllegalStateException(
                    "Input ended"
                );
            }

            System.out.println(
                "Enter an integer from "
                + min + " to " + max
            );
        }
    }

    // Calculate total marks
    static int sum(int[] marks) {

        int total = 0;

        for (int mark : marks) {
            total += mark;
        }

        return total;
    }
    // Find highest mark
    static int highest(int[] marks) {

        int max = marks[0];

        for (int mark : marks) {

            if (mark > max) {
                max = mark;
            }
        }

        return max;
    }

    // Check every subject
    static boolean passedAll(int[] marks) {

        for (int mark : marks) {

            if (mark < 40) {
                return false;
            }
        }

        return true;
    }

    // Determine final grade
    static String grade(
            double average,
            boolean passed) {

        if (!passed) {
            return "F";
        }

        if (average >= 90) {
            return "A+";
        }
        if (average >= 80) {
            return "A";
        }

        if (average >= 70) {
            return "B";
        }

        if (average >= 60) {
            return "C";
        }

        return "D";
    }

    // Main application
    public static void main(String[] args) {

        try (Scanner input = new Scanner(System.in)) {

            System.out.print("Student name: ");

            String name = input.nextLine();

            int n = readInt(
                input,
                "Number of subjects: ",
                1,
                10
            );

            int[] marks = new int[n];

            for (int i = 0; i < n; i++) {

                marks[i] = readInt(
                    input,
                    "Marks " + (i + 1) + ": ",
                    0,
                    100
                );
            }

            int total = sum(marks);

            double average = (double) total / n;

            boolean passed = passedAll(marks);

            System.out.println("\nReport: " + name);

            System.out.println(
                "Total: " + total + "/" + (n * 100)
            );

            System.out.printf(
                java.util.Locale.ROOT,
                "Average: %.2f%%%n",
                average
            );

            System.out.println(
                "Highest: " + highest(marks)
            );

            System.out.println(
                "Grade: " + grade(average, passed)
            );

            System.out.println(
                "Result: " + (passed ? "PASS" : "FAIL")
            );
        }
    }
}
