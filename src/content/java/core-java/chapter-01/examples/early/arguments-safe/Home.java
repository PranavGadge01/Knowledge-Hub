public class Home {
    public static void main(String[] args) {
        if (args.length < 2) {
            System.out.println("Usage: java Home <first> <second>");
            return;
        }

        System.out.println(args[0]);
        System.out.println(args[1]);
    }
}
