import java.util.Arrays;

public class ReassignDemo {

    static void change(int[] numbers) {

        numbers = new int[]{99, 98, 97};
    }

    public static void main(String[] args) {

        int[] arr = {10, 20, 30};

        change(arr);

        System.out.println(Arrays.toString(arr));
    }
}
