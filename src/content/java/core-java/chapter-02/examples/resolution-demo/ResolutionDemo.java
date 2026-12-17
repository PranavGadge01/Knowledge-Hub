public class ResolutionDemo {

    static void show(long value) {
        System.out.println("long");
    }

    static void show(Integer value) {
        System.out.println("Integer");
    }

    static void show(int... values) {
        System.out.println("varargs");
    }

    public static void main(String[] args) {
        show(10);
    }
}
