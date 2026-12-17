public class FactorialDemo {

    static long factorial(int n) {

        if (n < 0 || n > 20) {
            throw new IllegalArgumentException(
                "Enter a number between 0 and 20"
            );
        }

        if (n == 0 || n == 1) {
            return 1;
        }

        return n * factorial(n - 1);
    }

    public static void main(String[] args) {

        System.out.println(factorial(5));
    }
}
