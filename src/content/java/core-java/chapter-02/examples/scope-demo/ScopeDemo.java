public class ScopeDemo {
    static int number = 100;

    public static void main(String[] args) {
        int number = 20;
        System.out.println(number);
        System.out.println(ScopeDemo.number);

        if (number > 10) {
            int result = 50;
            System.out.println(result);
        }

        // System.out.println(result); // Error
    }
}
