public class BuilderDemo {

    public static void main(String[] args) {

        StringBuilder builder =
            new StringBuilder();

        builder.append("Java");

        builder.append(" Programming");
        builder.insert(0, "Core ");

        System.out.println(builder);

        String result = builder.toString();

        builder.setLength(0);

        System.out.println(result);

        System.out.println(builder.length());
    }
}
