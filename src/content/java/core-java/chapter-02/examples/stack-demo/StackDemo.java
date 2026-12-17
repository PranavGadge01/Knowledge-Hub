public class StackDemo {

    static int square(int x) {

        return x * x;
    }

    static int calculate(int a, int b) {

        return square(a) + square(b);
    }

    public static void main(String[] args) {

        int result = calculate(3, 4);

        System.out.println(result);
    }
}
