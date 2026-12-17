abstract class Vehicle {

    abstract void start();

    abstract void stop();

    void refuel() {

        System.out.println("Vehicle refueled");
    }
}

class Car extends Vehicle {
    @Override
    void start() {

        System.out.println("Car starts with key");
    }

    @Override
    void stop() {

        System.out.println("Car stopped");
    }
}

class Bike extends Vehicle {

    @Override
    void start() {

        System.out.println("Bike starts with button");
    }

    @Override
    void stop() {

        System.out.println("Bike stopped");
    }
}

public class VehicleDemo {

    public static void main(String[] args) {

        Vehicle v1 = new Car();

        Vehicle v2 = new Bike();

        v1.start();

        v2.start();

        v1.refuel();
        v1.stop();
    }
}
