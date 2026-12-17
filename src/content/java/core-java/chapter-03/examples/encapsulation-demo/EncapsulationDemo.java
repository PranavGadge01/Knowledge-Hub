class BankAccount {

    private long balance;

    BankAccount(long initialBalance) {

        if (initialBalance < 0) {

            throw new IllegalArgumentException(
                "Invalid opening balance"
            );
        }

        this.balance = initialBalance;
    }

    public long getBalance() {

        return balance;
    }

    public void deposit(long amount) {

        if (amount <= 0) {

            throw new IllegalArgumentException(
                "Deposit must be positive"
            );
        }

        balance = Math.addExact(balance, amount);
    }
    public boolean withdraw(long amount) {

        if (amount <= 0 || amount > balance) {

            return false;
        }

        balance -= amount;

        return true;
    }
}

public class EncapsulationDemo {

    public static void main(String[] args) {

        BankAccount account = new BankAccount(1000);

        account.deposit(500);

        boolean success = account.withdraw(300);

        System.out.println(success);

        System.out.println(account.getBalance());
    }
}
