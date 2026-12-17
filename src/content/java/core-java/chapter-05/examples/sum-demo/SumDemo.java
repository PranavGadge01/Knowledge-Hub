import java.util.List;

public class SumDemo {

    static double sum(
            List<? extends Number> numbers) {

        double total = 0;

        for (Number number : numbers) {

            total += number.doubleValue();
        }

        return total;
    }

    public static void main(String[] args) {

        System.out.println(
            sum(List.of(10, 20, 30))
        );

        System.out.println(
            sum(List.of(2.5, 3.5))
        );
    }
}
