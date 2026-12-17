import java.util.ArrayList;
import java.util.List;

public class PollutionDemo {

    public static void main(String[] args) {

        List<String> names =
            new ArrayList<>();

        List raw = names;

        raw.add(100);

        String name = names.get(0);

        System.out.println(name);
    }
}
