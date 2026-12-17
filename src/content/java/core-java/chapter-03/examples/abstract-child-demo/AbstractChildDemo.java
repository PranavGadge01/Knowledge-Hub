abstract class Animal {

    abstract void sound();
}

abstract class Dog extends Animal {

    // sound() remains abstract
}

class Puppy extends Dog {

    @Override
    void sound() {

        System.out.println("Puppy barks");
    }
}

public class AbstractChildDemo {

    public static void main(String[] args) {

        Animal animal = new Puppy();

        animal.sound();
    }
}
