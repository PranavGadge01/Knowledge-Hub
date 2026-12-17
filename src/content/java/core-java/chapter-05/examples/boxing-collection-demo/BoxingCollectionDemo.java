import java.util.ArrayList;

public class BoxingCollectionDemo {

    public static void main(String[] args) {

        ArrayList<Integer> marks =
            new ArrayList<>();

        marks.add(85);
        marks.add(90);

        int first = marks.get(0);

        int second = marks.get(1);

        System.out.println(first + second);
    }
}
