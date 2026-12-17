class Animal {

    void sound() {

        System.out.println("Animal sound");
    }
}

public class AnonymousAnimal {

    public static void main(String[] args) {

        Animal animal = new Animal() {

            @Override
            void sound() {

                System.out.println("Custom sound");
            }
        };

        animal.sound();
    }
}
