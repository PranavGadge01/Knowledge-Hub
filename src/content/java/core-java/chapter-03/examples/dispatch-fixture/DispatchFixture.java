public class DispatchFixture {
    static class Animal {
        String name = "Animal";

        void sound() {
            System.out.println("Animal sound");
        }

        static void identify() {
            System.out.println("Animal static method");
        }
    }

    static class Dog extends Animal {
        String name = "Dog";

        @Override
        void sound() {
            System.out.println("Dog barks");
        }

        static void identify() {
            System.out.println("Dog static method");
        }
    }

    static class Cat extends Animal {
        String name = "Cat";

        @Override
        void sound() {
            System.out.println("Cat meows");
        }

        static void identify() {
            System.out.println("Cat static method");
        }
    }

    public static void main(String[] args) {
        Animal[] receivers = {new Animal(), new Dog(), new Cat()};
        for (Animal a : receivers) {
            a.sound();
            a.identify(); // Exercise selection by the expression's declared type.
            System.out.println(a.name);
        }
    }
}
