interface Vehicle {

    void start();

    default void stop() {

        System.out.println("Vehicle stopped");
    }
}

class Car implements Vehicle {

    @Override
    public void start() {

        System.out.println("Car started");
    }
}

public class DefaultMethodDemo {

    public static void main(String[] args) {

        Vehicle vehicle = new Car();

        vehicle.start();

        vehicle.stop();
    }
}
