class NumericBox<T extends Number> {

    private final T value;

    NumericBox(T value) {

        this.value = value;
    }

    double square() {

        double number = value.doubleValue();

        return number * number;
    }
}

public class BoundedDemo {

    public static void main(String[] args) {

        NumericBox<Integer> integerBox =
            new NumericBox<>(5);

        NumericBox<Double> doubleBox =
            new NumericBox<>(2.5);

        System.out.println(integerBox.square());

        System.out.println(doubleBox.square());
    }
}
