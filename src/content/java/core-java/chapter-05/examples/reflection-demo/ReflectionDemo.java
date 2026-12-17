import java.util.List;

public class ReflectionDemo {

    List<String> names;

    public static void main(String[] args)
            throws Exception {
        var field = ReflectionDemo.class
            .getDeclaredField("names");

        System.out.println(field.getType());

        System.out.println(
            field.getGenericType()
        );
    }
}
