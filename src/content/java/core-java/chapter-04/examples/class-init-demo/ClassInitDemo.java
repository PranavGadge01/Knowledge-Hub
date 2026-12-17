class Config {

    static {

        System.out.println("Config initialized");
    }

    static final int LIMIT = 100;
    static int timeout = 30;
}

public class ClassInitDemo {

    public static void main(String[] args)
            throws Exception {

        System.out.println(Config.LIMIT);

        Class.forName(
            "Config",
            false,
            ClassInitDemo.class.getClassLoader()
        );

        System.out.println("Class loaded");

        System.out.println(Config.timeout);
    }
}
