public class ConversionDemo {

    public static void main(String[] args) {

        String text = "123";

        int primitive =
            Integer.parseInt(text);

        Integer wrapper =
            Integer.valueOf(text);

        String converted =
            Integer.toString(primitive);

        System.out.println(primitive + 1);

        System.out.println(wrapper + 1);

        System.out.println(converted + 1);
    }
}
