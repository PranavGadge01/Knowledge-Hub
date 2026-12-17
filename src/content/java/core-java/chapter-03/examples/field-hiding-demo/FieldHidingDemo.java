class Parent {

    int number = 10;
}

class Child extends Parent {

    int number = 20;
}

public class FieldHidingDemo {

    public static void main(String[] args) {

        Parent p = new Child();

        System.out.println(p.number);

        Child c = (Child) p;

        System.out.println(c.number);
    }
}
