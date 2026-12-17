public class InitDemo {

    static int shared = initializeStatic();

    int value = initializeInstance();

    static {

        System.out.println("Static block");
    }

    {

        System.out.println("Instance block");
    }

    InitDemo() {

        System.out.println("Constructor");
    }

    static int initializeStatic() {

        System.out.println("Static field");

        return 100;
    }

    static int initializeInstance() {

        System.out.println("Instance field");

        return 50;
    }

    public static void main(String[] args) {

        System.out.println("Main method");

        new InitDemo();
        System.out.println("--- Second object ---");

        new InitDemo();
    }
}
