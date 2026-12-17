class Parent {

    static {

        System.out.println("Parent static");
    }
    int a = initializeA();

    {

        System.out.println("Parent instance block");
    }

    Parent() {

        System.out.println("Parent constructor");
    }

    static int initializeA() {

        System.out.println("Parent field");

        return 10;
    }
}

class Child extends Parent {

    static {

        System.out.println("Child static");
    }

    int b = initializeB();

    {

        System.out.println("Child instance block");
    }

    Child() {

        System.out.println("Child constructor");
    }

    static int initializeB() {
        System.out.println("Child field");

        return 20;
    }
}

public class InheritanceInitDemo {

    public static void main(String[] args) {

        new Child();

        System.out.println("--- Second object ---");

        new Child();
    }
}
