class Parent {

    int x = 10;
}

class Child extends Parent {

    int x = 20;

    void display() {

        System.out.println(x);

        System.out.println(this.x);

        System.out.println(super.x);
    }
}

public class SuperFieldDemo {

    public static void main(String[] args) {

        Child c = new Child();

        c.display();
    }
}
