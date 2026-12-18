package com.knowledgehub.garage;

public final class Car {
    private final Engine engine;

    public Car(Engine engine) {
        this.engine = java.util.Objects.requireNonNull(engine, "engine");
    }

    public String start() {
        return engine.start();
    }
}
