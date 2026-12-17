class Helper {
    static {
        System.out.println("Helper initialized");
    }

    static void greet() {
        System.out.println("Hello from Helper");
    }
}

public class LoadDemo {
    public static void main(String[] args) {
        System.out.println("Main started");
        Helper.greet();
        Helper.greet();
    }
}
