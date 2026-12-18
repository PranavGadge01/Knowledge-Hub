package com.knowledgehub.garage;

public final class Garage {
    public static void main(String[] args) {
        Engine engine;
        if (args.length == 0) {
            engine = new PetrolEngine();
        } else if (args.length == 1 && "electric".equals(args[0])) {
            engine = new ElectricEngine();
        } else {
            throw new IllegalArgumentException("Use no arguments or electric");
        }

        Car car = new Car(engine);
        System.out.println(car.start());
    }
}
