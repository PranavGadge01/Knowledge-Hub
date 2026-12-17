import java.util.Arrays;
import java.util.Locale;

public class StringMethodsDemo {

    public static void main(String[] args) {

        String text = "  Java Programming  ";

        String cleaned = text.strip();

        System.out.println(cleaned);

        System.out.println(cleaned.length());

        System.out.println(
            cleaned.substring(0, 4)
        );

        System.out.println(
            cleaned.toUpperCase(Locale.ROOT)
        );

        System.out.println(
            cleaned.indexOf("Programming")
        );
        System.out.println(
            Arrays.toString(cleaned.split(" "))
        );

        System.out.println(
            cleaned.replace("Java", "Core Java")
        );
    }
}
