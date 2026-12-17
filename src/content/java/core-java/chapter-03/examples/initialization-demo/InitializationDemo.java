class Parent {

    static {
        System.out.println("1. Parent static block");
    }

    int number = 10;

    {
        System.out.println(
            "3. Parent instance block: " + number
        );
    }

    Parent() {
        System.out.println("4. Parent constructor");
    }
}

class Child extends Parent {

    static {
        System.out.println("2. Child static block");
    }

    int value = 20;

    {
        System.out.println(
            "5. Child instance block: " + value
        );
    }

    Child() {
        System.out.println("6. Child constructor");
    }
}

public class InitializationDemo {

    public static void main(String[] args) {

        new Child();

        System.out.println("--- Second object ---");

        new Child();
    }
}
