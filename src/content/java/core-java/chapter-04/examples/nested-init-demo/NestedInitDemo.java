class Outer {

    static {

        System.out.println("Outer initialized");
    }

    static class Nested {

        static {

            System.out.println("Nested initialized");
        }

        static void show() {

            System.out.println("Nested method");
        }
    }
}

public class NestedInitDemo {

    public static void main(String[] args) {

        Outer.Nested.show();
    }
}
