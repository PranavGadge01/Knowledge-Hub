class Session implements AutoCloseable {

    Session() {

        System.out.println("Session opened");
    }

    void execute() {

        System.out.println("Executing operation");
    }

    @Override
    public void close() {

        System.out.println("Session closed");
    }
}

public class ResourceDemo {

    public static void main(String[] args) {

        try (Session session = new Session()) {

            session.execute();
        }
    }
}
