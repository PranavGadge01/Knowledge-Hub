public class MaximumDemo {

    static <T extends Comparable<? super T>>
    T max(T a, T b) {

        return a.compareTo(b) >= 0 ? a : b;
    }

    public static void main(String[] args) {

        System.out.println(max(10, 20));

        System.out.println(max(5.5, 2.5));

        System.out.println(
            max("Apple", "Banana")
        );
    }
}
