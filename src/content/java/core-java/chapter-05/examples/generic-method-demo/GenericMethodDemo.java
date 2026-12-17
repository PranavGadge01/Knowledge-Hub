public class GenericMethodDemo {

    static <T> T identity(T value) {

        return value;
    }

    static <T> void printArray(T[] array) {

        for (T item : array) {

            System.out.println(item);
        }
    }

    public static void main(String[] args) {

        String language = identity("Java");

        Integer number = identity(100);

        System.out.println(language);

        System.out.println(number);

        printArray(
            new String[]{"Amit", "Neha"}
        );

        printArray(
            new Integer[]{10, 20}
        );
    }
}
