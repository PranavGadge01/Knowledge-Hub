import java.util.regex.Pattern;
import java.util.regex.Matcher;

public class RegexDemo {

    public static void main(String[] args) {

        Pattern pattern =
            Pattern.compile("\\d+");

        Matcher matcher =
            pattern.matcher("Student101");

        if (matcher.find()) {

            System.out.println(matcher.group());
        }
    }
}
