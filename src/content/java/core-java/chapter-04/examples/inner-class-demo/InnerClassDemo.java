class Outer {

    private int number = 100;

    class Inner {

        void show() {

            System.out.println(number);
        }

        void update(int value) {
            number = value;
        }
    }

    int getNumber() {

        return number;
    }
}

public class InnerClassDemo {

    public static void main(String[] args) {

        Outer outer = new Outer();

        Outer.Inner inner = outer.new Inner();

        inner.show();

        inner.update(500);

        System.out.println(
            outer.getNumber()
        );
    }
}
