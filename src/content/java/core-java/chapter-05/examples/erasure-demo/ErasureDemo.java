public class ErasureDemo {

    static class Box<T> {

        private T value;

        Box(T value) {

            this.value = value;
        }
    }

    public static void main(String[] args) {

        Box<Integer> number =
            new Box<>(10);

        Box<String> text =
            new Box<>("Java");

        System.out.println(
            number.getClass().equals(
                text.getClass()
            )
        );
    }
}
