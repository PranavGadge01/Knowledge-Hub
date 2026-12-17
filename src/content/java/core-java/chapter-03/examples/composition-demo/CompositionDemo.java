import java.util.ArrayList;
import java.util.List;

class Order {

    private final List<OrderItem> items =
        new ArrayList<>();

    void addItem(String name, int quantity) {

        if (quantity <= 0) {

            throw new IllegalArgumentException();
        }
        items.add(new OrderItem(name, quantity));
    }

    void display() {

        for (OrderItem item : items) {

            System.out.println(
                item.name + " x " + item.quantity
            );
        }
    }

    private static final class OrderItem {

        private final String name;

        private final int quantity;

        private OrderItem(String name, int quantity) {

            this.name = name;

            this.quantity = quantity;
        }
    }
}

public class CompositionDemo {

    public static void main(String[] args) {

        Order order = new Order();

        order.addItem("Pizza", 2);

        order.addItem("Burger", 1);

        order.display();
    }
}
