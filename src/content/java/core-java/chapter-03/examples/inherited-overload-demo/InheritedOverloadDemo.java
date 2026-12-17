class Parent {

    void show(int number) {

        System.out.println("Integer: " + number);
    }
}

class Child extends Parent {

    void show(String text) {

        System.out.println("String: " + text);
    }
}
public class InheritedOverloadDemo {

    public static void main(String[] args) {

        Child child = new Child();

        child.show(100);

        child.show("Java");
    }
}
