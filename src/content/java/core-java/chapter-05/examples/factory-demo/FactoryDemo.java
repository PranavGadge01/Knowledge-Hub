import java.util.function.Supplier;

class Factory<T> {

    private final Supplier<T> supplier;

    Factory(Supplier<T> supplier) {

        this.supplier = supplier;
    }

    T create() {

        return supplier.get();
    }
}

public class FactoryDemo {

    public static void main(String[] args) {

        Factory<StringBuilder> factory =
            new Factory<>(StringBuilder::new);

        StringBuilder builder =
            factory.create();

        builder.append("Java");

        System.out.println(builder);
    }
}
