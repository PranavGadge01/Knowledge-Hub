import java.util.Scanner;

public class ArrayInput {

    public static void main(String[] args) {

        try (Scanner sc = new Scanner(System.in)) {

            int[] marks = new int[5];

            for (int i = 0; i < marks.length; i++) {

                System.out.print(
                    "Enter marks " + (i + 1) + ": "
                );

                marks[i] = sc.nextInt();
            }

            System.out.println("Entered marks:");

            for (int mark : marks) {
                System.out.println(mark);
            }
        }
    }
}
