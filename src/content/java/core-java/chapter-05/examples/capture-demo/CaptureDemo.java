import java.util.ArrayList;
import java.util.List;

public class CaptureDemo {

    static void swapFirstTwo(List<?> list) {

        swapHelper(list);
    }

    private static <T> void swapHelper(
            List<T> list) {

        T first = list.get(0);

        list.set(0, list.get(1));
        list.set(1, first);
    }

    public static void main(String[] args) {

        List<String> names = new ArrayList<>(
            List.of("Amit", "Neha")
        );

        swapFirstTwo(names);

        System.out.println(names);
    }
}
