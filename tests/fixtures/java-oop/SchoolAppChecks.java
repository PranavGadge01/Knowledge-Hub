import java.util.Arrays;

// Source extension from PDF page 154, kept outside the original SchoolApp.java.
class PassFailGrading implements GradingPolicy {
    @Override
    public String grade(int[] marks) {
        for (int mark : marks) {
            if (mark < 40) {
                return "FAIL";
            }
        }
        return "PASS";
    }
}

final class SchoolAppChecks {
    public static void main(String[] args) {
        rejects(NullPointerException.class, () -> new Student(1, null, new int[]{80}));
        rejects(IllegalArgumentException.class, () -> new Student(1, " \t", new int[]{80}));
        rejects(IllegalArgumentException.class, () -> new Student(0, "Amit", new int[]{80}));
        rejects(IllegalArgumentException.class, () -> new Student(-1, "Amit", new int[]{80}));
        rejects(NullPointerException.class, () -> new Result(null));
        rejects(IllegalArgumentException.class, () -> new Result(new int[]{}));
        rejects(IllegalArgumentException.class, () -> new Result(new int[]{-1}));
        rejects(IllegalArgumentException.class, () -> new Result(new int[]{101}));
        rejects(NullPointerException.class, () -> new Classroom(null));

        GradingPolicy standard = new StandardGrading();
        GradingPolicy passFail = new PassFailGrading();
        Classroom classroom = new Classroom(standard);
        rejects(NullPointerException.class, () -> classroom.add(null));

        int[] callerMarks = {85, 90, 76};
        Student amit = new Student(101, "Amit", callerMarks);
        callerMarks[0] = 0;
        check(amit.average() == 251.0 / 3.0, "Constructor must copy incoming marks");
        check(amit.getRollNumber() == 101 && amit.getName().equals("Amit"), "Student identity");
        check(((Person) amit).role().equals("Student"), "Role dispatch");

        int[][] policyArgument = new int[1][];
        String policyResult = amit.grade(marks -> {
            check(Arrays.equals(marks, new int[]{85, 90, 76}), "Policy sees original contents");
            policyArgument[0] = marks;
            marks[0] = 0;
            return "TEST";
        });
        check(policyResult.equals("TEST"), "Policy result is returned");
        policyArgument[0][1] = 0;
        check(amit.average() == 251.0 / 3.0, "Policy must get a copy");
        check(amit.grade(standard).equals("A"), "Amit's standard grade");
        check(amit.grade(passFail).equals("PASS"), "Amit's passing result");

        Student neha = new Student(102, "Neha", new int[]{95, 35});
        check(neha.average() == 65.0, "Neha's average");
        check(neha.grade(standard).equals("F"), "Failing mark overrides average grade");
        check(neha.grade(passFail).equals("FAIL"), "Neha's failing result");

        check(new Result(new int[]{100}).grade(standard).equals("A+"), "A+ threshold");
        check(new Result(new int[]{80}).grade(standard).equals("A"), "A threshold");
        check(new Result(new int[]{70}).grade(standard).equals("B"), "B threshold");
        check(new Result(new int[]{60}).grade(standard).equals("C"), "C threshold");
        check(new Result(new int[]{40}).grade(standard).equals("D"), "D threshold");
        check(new Result(new int[]{0}).grade(standard).equals("F"), "F threshold");
        check(new Result(new int[]{40}).grade(passFail).equals("PASS"), "Pass threshold");
        System.out.println("SchoolApp validation, grading, averages and defensive copying passed.");
    }

    private static void rejects(Class<? extends RuntimeException> expected, Runnable operation) {
        try {
            operation.run();
        } catch (RuntimeException actual) {
            if (expected.isInstance(actual)) {
                return;
            }
            throw new AssertionError("Expected " + expected.getSimpleName(), actual);
        }
        throw new AssertionError("Expected " + expected.getSimpleName());
    }

    private static void check(boolean condition, String detail) {
        if (!condition) {
            throw new AssertionError(detail);
        }
    }
}
