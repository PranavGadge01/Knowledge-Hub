import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

public class OrderAnalytics {
    // 1. Define supported order states.
    enum Status { PENDING, PAID, CANCELLED }

    // 2. Immutable order model.
    record Order(int id, String customer, long amountPaise,
                 LocalDate date, Status status) {
        Order {
            if (id <= 0 || amountPaise < 0 || customer == null
                    || customer.isBlank()) {
                throw new IllegalArgumentException("Invalid order");
            }
            Objects.requireNonNull(date);
            Objects.requireNonNull(status);
        }
    }

    // 3. Convert non-negative paise into formatted Indian currency text.
    static String money(long paise) {
        return String.format(Locale.ROOT, "INR %d.%02d",
                paise / 100, paise % 100);
    }

    public static void main(String[] args) {
        LocalDate day = LocalDate.of(2026, 1, 10);

        // 4. Sample data.
        var orders = List.of(
                new Order(101, "Amit", 15000, day, Status.PAID),
                new Order(102, "Neha", 8000, day, Status.PENDING),
                new Order(103, "Amit", 5000, day, Status.PAID),
                new Order(104, "Rahul", 12000, day, Status.CANCELLED),
                new Order(105, "Neha", 20000, day, Status.PAID)
        );

        // 5. Filter paid orders.
        var paid = orders.stream()
                .filter(o -> o.status() == Status.PAID)
                .toList();

        // 6. Calculate revenue.
        long revenue = paid.stream()
                .mapToLong(Order::amountPaise)
                .reduce(0L, Math::addExact);

        // 7. Group revenue by customer.
        Map<String, Long> totals = paid.stream().collect(
                Collectors.groupingBy(
                        Order::customer,
                        TreeMap::new,
                        Collectors.reducing(
                                0L, Order::amountPaise, Math::addExact)));

        // 8. Find largest paid order.
        Optional<Order> largest = paid.stream().max(
                Comparator.comparingLong(Order::amountPaise)
                        .thenComparingInt(Order::id));

        // 9. Partition all orders by paid status.
        Map<Boolean, Long> counts = orders.stream().collect(
                Collectors.partitioningBy(
                        o -> o.status() == Status.PAID,
                        Collectors.counting()));

        // 10. Generate the report.
        System.out.println("Paid orders: " + counts.get(true));
        System.out.println("Other orders: " + counts.get(false));
        System.out.println("Revenue: " + money(revenue));
        totals.forEach((name, total) ->
                System.out.println(name + ": " + money(total)));
        System.out.println("Largest: " + largest.map(o ->
                o.customer() + " / " + money(o.amountPaise()))
                .orElse("None"));
    }
}
