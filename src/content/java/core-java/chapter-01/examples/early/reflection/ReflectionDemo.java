public class ReflectionDemo {
    public static void main(String[] args) throws ClassNotFoundException {
        Class<?> type = Class.forName("java.lang.String");
        System.out.println(type.getName());
    }
}
