class Outer {

    private static int shared = 100;

    private int instanceValue = 50;
    static class Nested {

        void display() {

            System.out.println(shared);
        }

        void displayOuter(Outer outer) {

            System.out.println(
                outer.instanceValue
            );
        }
    }
}

public class StaticNestedDemo {

    public static void main(String[] args) {

        Outer.Nested nested =
            new Outer.Nested();

        nested.display();

        Outer outer = new Outer();

        nested.displayOuter(outer);
    }
}
