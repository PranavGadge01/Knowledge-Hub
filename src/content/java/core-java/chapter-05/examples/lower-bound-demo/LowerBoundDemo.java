import java.util.ArrayList;
import java.util.List;

public class LowerBoundDemo {

    static void addScores(
            List<? super Integer> destination) {

        destination.add(85);

        destination.add(90);
    }

    public static void main(String[] args) {

        List<Number> numbers =
            new ArrayList<>();

        addScores(numbers);

        System.out.println(numbers);

        List<Object> objects =
            new ArrayList<>();

        addScores(objects);
        System.out.println(objects);
    }
}
