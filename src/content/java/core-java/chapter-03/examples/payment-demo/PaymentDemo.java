interface Payment {

    void pay(int amount);
}

class UPIPayment implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println(
            "UPI payment: Rs. " + amount
        );
    }
}

class CardPayment implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println(
            "Card payment: Rs. " + amount
        );
    }
}

class CashPayment implements Payment {

    @Override
    public void pay(int amount) {

        System.out.println(
            "Cash payment: Rs. " + amount
        );
    }
}

class Checkout {

    private final Payment payment;

    Checkout(Payment payment) {

        this.payment = payment;
    }

    void completeOrder(int amount) {

        if (amount <= 0) {

            throw new IllegalArgumentException(
                "Invalid amount"
            );
        }

        payment.pay(amount);
    }
}
public class PaymentDemo {

    public static void main(String[] args) {

        Checkout checkout1 =
            new Checkout(new UPIPayment());

        checkout1.completeOrder(500);

        Checkout checkout2 =
            new Checkout(new CardPayment());

        checkout2.completeOrder(1000);
    }
}
