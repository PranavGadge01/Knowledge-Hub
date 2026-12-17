class Parent {

    void show(Object value) {

        System.out.println("Parent Object");
    }
}

class Child extends Parent {

    @Override
    void show(Object value) {
        System.out.println("Child Object");
    }

    void show(String value) {

        System.out.println("Child String");
    }
}

public class CombinedDemo {

    public static void main(String[] args) {

        Parent p = new Child();

        p.show("Java");

        Child c = new Child();

        c.show("Java");
    }
}
