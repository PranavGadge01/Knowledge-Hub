public class LocalClassDemo {

    private String college = "SPIT";

    void generateReport(String name) {

        int passingMarks = 40;

        class Report {

            void print() {

                System.out.println(college);

                System.out.println(name);

                System.out.println(passingMarks);
            }
        }

        Report report = new Report();

        report.print();
    }

    public static void main(String[] args) {

        LocalClassDemo demo =
            new LocalClassDemo();

        demo.generateReport("Amit");
    }
}
