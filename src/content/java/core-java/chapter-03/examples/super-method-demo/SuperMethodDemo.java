class Parent {

    void show() {

        System.out.println("Parent implementation");
    }
}

class Child extends Parent {

    @Override
    void show() {

        super.show();

        System.out.println("Child implementation");
    }
}

public class SuperMethodDemo {

    public static void main(String[] args) {

        new Child().show();
    }
}
