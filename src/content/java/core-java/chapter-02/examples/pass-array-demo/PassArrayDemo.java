import java.util.Arrays;

public class PassArrayDemo {

    static void change(int[] numbers) {

        numbers[0] = 99;
    }

    public static void main(String[] args) {

        int[] arr = {10, 20, 30};

        change(arr);

        System.out.println(Arrays.toString(arr));
    }
}
