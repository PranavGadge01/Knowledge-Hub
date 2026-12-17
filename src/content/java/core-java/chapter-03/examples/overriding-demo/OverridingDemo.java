class Animal {

    void sound() {

        System.out.println("Animal sound");
    }
}

class Dog extends Animal {

    @Override
    void sound() {

        System.out.println("Dog barks");
    }
}

class Cat extends Animal {

    @Override
    void sound() {

        System.out.println("Cat meows");
    }
}

public class OverridingDemo {

    public static void main(String[] args) {

        Animal a = new Animal();

        Animal b = new Dog();

        Animal c = new Cat();

        a.sound();
        b.sound();
        c.sound();
    }
}
