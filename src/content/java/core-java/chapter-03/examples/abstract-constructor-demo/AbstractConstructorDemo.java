abstract class Vehicle {

    String brand;

    Vehicle(String brand) {

        this.brand = brand;

        System.out.println("Vehicle constructor");
    }
}

class Car extends Vehicle {

    Car(String brand) {

        super(brand);

        System.out.println("Car constructor");
    }
}

public class AbstractConstructorDemo {
    public static void main(String[] args) {

        Car car = new Car("Toyota");

        System.out.println(car.brand);
    }
}
