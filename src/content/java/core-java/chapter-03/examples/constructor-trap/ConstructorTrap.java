class Parent {

    Parent() {

        show();
    }

    void show() {
    }
}

class Child extends Parent {

    int number = 100;

    @Override
    void show() {

        System.out.println(number);
    }
}

public class ConstructorTrap {

    public static void main(String[] args) {

        new Child();
    }
}
