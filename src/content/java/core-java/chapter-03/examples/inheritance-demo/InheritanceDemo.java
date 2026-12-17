class Parent {

    int x = 10;

    void show() {

        System.out.println("Parent class method");
    }
}

class Child extends Parent {

    int y = 20;

    void display() {

        System.out.println("Child class method");
    }
}
public class InheritanceDemo {

    public static void main(String[] args) {

        Child c = new Child();

        System.out.println(c.x);

        System.out.println(c.y);

        c.show();

        c.display();
    }
}
