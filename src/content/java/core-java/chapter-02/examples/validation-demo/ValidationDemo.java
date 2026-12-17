import java.util.Scanner;

public class ValidationDemo {

    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {

            System.out.print("Enter marks: ");

            while (sc.hasNext()) {

                if (sc.hasNextInt()) {

                    int marks = sc.nextInt();

                    if (marks >= 0 && marks <= 100) {
                        System.out.println(
                            "Accepted: " + marks
                        );
                        break;
                    }

                } else {
                    sc.next(); // Discard invalid token
                }

                System.out.print("Enter valid marks: ");
            }
        }
    }
}
