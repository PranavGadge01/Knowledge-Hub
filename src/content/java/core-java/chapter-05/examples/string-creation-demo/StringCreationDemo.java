import java.nio.charset.StandardCharsets;

public class StringCreationDemo {
    public static void main(String[] args) {

        String a = "Java";

        String b = new String("Java");

        char[] letters = {'J', 'a', 'v', 'a'};

        String c = new String(letters);

        byte[] bytes = {74, 97, 118, 97};

        String d = new String(
            bytes,
            StandardCharsets.UTF_8
        );

        String e = String.valueOf(123);

        System.out.println(a);
        System.out.println(b);
        System.out.println(c);
        System.out.println(d);
        System.out.println(e);
    }
}
