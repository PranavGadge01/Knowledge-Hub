class Parent {

    static int number = 100;

    static void show() {

        System.out.println("Parent static method");
    }
}

class Child extends Parent {
}

public class StaticInheritanceDemo {

    public static void main(String[] args) {

        System.out.println(Child.number);

        Child.show();

        Child.number = 200;

        System.out.println(Parent.number);
    }
}
