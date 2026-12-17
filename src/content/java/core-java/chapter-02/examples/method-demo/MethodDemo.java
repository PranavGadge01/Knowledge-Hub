public class MethodDemo {

    static void greet() {

        System.out.println("Hello Java");
    }

    static void greetUser(String name) {

        System.out.println("Hello " + name);
    }

    static int getDefaultMarks() {

        return 100;
    }

    static int add(int a, int b) {

        return a + b;
    }

    public static void main(String[] args) {

        greet();

        greetUser("Amit");

        System.out.println(getDefaultMarks());
        System.out.println(add(10, 20));
    }
}
