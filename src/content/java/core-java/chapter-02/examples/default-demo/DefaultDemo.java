public class DefaultDemo {
    int number;
    double price;
    boolean active;
    char letter;
    String name;

    public static void main(String[] args) {
        DefaultDemo obj = new DefaultDemo();
        System.out.println(obj.number);
        System.out.println(obj.price);
        System.out.println(obj.active);
        System.out.println((int) obj.letter);
        System.out.println(obj.name);
    }
}
