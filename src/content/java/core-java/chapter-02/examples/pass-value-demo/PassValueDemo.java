public class PassValueDemo {

    static void change(int number) {

        number = 99;
    }

    public static void main(String[] args) {

        int x = 10;

        change(x);

        System.out.println(x);
    }
}
