public class StackDemo {

    static void methodC() {

        int c = 30;

        System.out.println(c);
    }

    static void methodB() {
        int b = 20;

        methodC();
    }

    static void methodA() {

        int a = 10;

        methodB();
    }

    public static void main(String[] args) {

        methodA();
    }
}
