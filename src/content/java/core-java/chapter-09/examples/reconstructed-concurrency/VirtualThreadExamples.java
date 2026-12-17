import java.util.concurrent.CountDownLatch;

/** Java 21+ reconstruction; kept separate from the Java 17 source baseline. */
public final class VirtualThreadExamples {
    private VirtualThreadExamples() {}

    public static void main(String[] args) throws InterruptedException {
        CountDownLatch completed = new CountDownLatch(2);
        Thread first = Thread.startVirtualThread(() -> {
            System.out.println("virtual task A: " + Thread.currentThread().isVirtual());
            completed.countDown();
        });
        Thread second = Thread.ofVirtual().name("virtual-task-B").start(() -> {
            System.out.println("virtual task B: " + Thread.currentThread().isVirtual());
            completed.countDown();
        });
        completed.await();
        first.join();
        second.join();
        System.out.println("Both virtual tasks completed");
    }
}
