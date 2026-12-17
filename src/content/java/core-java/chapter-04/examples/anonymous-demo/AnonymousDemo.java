interface Greeting {

    void greet();
}

public class AnonymousDemo {

    public static void main(String[] args) {

        Greeting greeting = new Greeting() {

            @Override
            public void greet() {

                System.out.println("Hello Java");
            }
        };

        greeting.greet();
    }
}
