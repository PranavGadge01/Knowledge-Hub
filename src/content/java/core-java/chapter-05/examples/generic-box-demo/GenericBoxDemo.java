class Box<T> {

    private T value;

    Box(T value) {

        this.value = value;
    }
    void set(T value) {

        this.value = value;
    }

    T get() {

        return value;
    }
}

public class GenericBoxDemo {

    public static void main(String[] args) {

        Box<String> language =
            new Box<>("Java");

        Box<Integer> marks =
            new Box<>(85);

        Box<Double> price =
            new Box<>(99.50);

        System.out.println(language.get());

        System.out.println(marks.get());

        System.out.println(price.get());
    }
}
