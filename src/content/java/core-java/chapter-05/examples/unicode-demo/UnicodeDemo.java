import java.nio.charset.StandardCharsets;
import java.util.Arrays;

public class UnicodeDemo {

    public static void main(String[] args) {

        String text = "A😀";
        System.out.println(text.length());

        System.out.println(
            text.codePointCount(0, text.length())
        );

        System.out.printf(
            "U+%X%n",
            text.codePointAt(1)
        );

        byte[] bytes =
            text.getBytes(StandardCharsets.UTF_8);

        System.out.println(bytes.length);

        System.out.println(
            Arrays.toString(bytes)
        );

        String decoded = new String(
            bytes,
            StandardCharsets.UTF_8
        );

        System.out.println(decoded);
    }
}
