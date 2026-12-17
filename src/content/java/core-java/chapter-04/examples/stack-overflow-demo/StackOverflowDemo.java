public class StackOverflowDemo {

    static void recurse() {

        recurse();
    }

    public static void main(String[] args) {

        recurse();
    }
}
