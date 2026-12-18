package com.knowledgehub.garage;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CarTest {
    static final class RecordingEngine implements Engine {
        int calls;

        public String start() {
            calls++;
            return "recorded";
        }
    }

    @Test
    void delegatesExactlyOnce() {
        RecordingEngine fake = new RecordingEngine();
        Car car = new Car(fake);
        assertEquals(0, fake.calls);
        assertEquals("recorded", car.start());
        assertEquals(1, fake.calls);
    }

    @Test
    void rejectsMissingEngine() {
        var error = assertThrows(NullPointerException.class, () -> new Car(null));
        assertEquals("engine", error.getMessage());
    }
}
