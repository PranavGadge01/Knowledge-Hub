import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

public class LanguageChecks {
    private static void check(boolean condition) {
        if (!condition) throw new AssertionError();
    }

    static Integer box(int n) { return n; }
    static int unbox(Integer n) { return n; }
    static String concat(String name, int n) { return name + n; }

    static class Node<T> { void set(T value) {} }

    static class IntegerNode extends Node<Integer> {
        @Override void set(Integer value) {}
    }

    static <T> void copy(List<? extends T> source, List<? super T> target) {
        for (T value : source) target.add(value);
    }

    public static void main(String[] args) {
        String folded = "Ja" + "va";
        String part = "Ja";
        check(folded == "Java" && part + "va" != folded);
        check(new String("Java").intern() == folded);
        String text = "A😀";
        check(text.length() == 3 && text.codePointCount(0, text.length()) == 2
            && text.getBytes(StandardCharsets.UTF_8).length == 5);
        check(Integer.valueOf(-128) == Integer.valueOf(-128));
        check(Integer.valueOf(127) == Integer.valueOf(127));
        StringBuilder builder = new StringBuilder();
        check(builder.capacity() == 16);
        builder.append("a".repeat(17));
        check(builder.capacity() == 34);
        check("A,B,".split(",").length == 2 && "A,B,".split(",", -1).length == 3);
        check(new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass());
        List<Number> target = new ArrayList<>();
        copy(List.of(10, 20), target);
        check(target.equals(List.of(10, 20)));
        check(box(10).equals(10) && unbox(10) == 10 && concat("A", 10).equals("A10"));
        System.out.println("String, Unicode, wrapper, builder and generics checks passed.");
    }
}
