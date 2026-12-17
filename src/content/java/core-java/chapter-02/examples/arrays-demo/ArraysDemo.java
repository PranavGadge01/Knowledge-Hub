import java.util.Arrays;

public class ArraysDemo {

    public static void main(String[] args) {
        int[] numbers = {50, 10, 30, 20};

        Arrays.sort(numbers);

        System.out.println(Arrays.toString(numbers));

        int index = Arrays.binarySearch(numbers, 30);

        System.out.println("Index: " + index);

        int[] copy = Arrays.copyOf(numbers, 6);

        System.out.println(Arrays.toString(copy));
    }
}
