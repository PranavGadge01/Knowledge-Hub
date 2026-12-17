public class LoaderDemo {
    public static void main(String[] args) {
        System.out.println(
            String.class.getClassLoader()
        );
        System.out.println(
            ClassLoader.getPlatformClassLoader()
        );
        System.out.println(
            LoaderDemo.class.getClassLoader()
        );
    }
}
