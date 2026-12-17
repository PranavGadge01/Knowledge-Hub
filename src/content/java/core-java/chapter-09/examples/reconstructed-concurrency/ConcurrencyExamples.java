import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.CyclicBarrier;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.ForkJoinPool;
import java.util.concurrent.RecursiveTask;
import java.util.concurrent.Semaphore;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.LongAdder;
import java.util.concurrent.locks.ReentrantLock;
import java.util.concurrent.ConcurrentHashMap;

/** Reconstructed, deterministic examples for the Chapter 9 export gaps. */
public final class ConcurrencyExamples {
    private ConcurrencyExamples() {}
    private static volatile boolean publishedReady;

    private static final class GreetingThread extends Thread {
        GreetingThread(String name) { super(name); }
        @Override public void run() { System.out.println("Thread subclass: " + getName()); }
    }

    private static final class SumTask extends RecursiveTask<Integer> {
        private static final long serialVersionUID = 1L;
        private final int first;
        private final int last;
        SumTask(int first, int last) { this.first = first; this.last = last; }
        @Override protected Integer compute() {
            if (last - first < 10) {
                int sum = 0;
                for (int value = first; value <= last; value++) sum += value;
                return sum;
            }
            int middle = (first + last) >>> 1;
            SumTask left = new SumTask(first, middle);
            SumTask right = new SumTask(middle + 1, last);
            left.fork();
            return right.compute() + left.join();
        }
    }

    private static void threadCreation() throws InterruptedException {
        Thread subclass = new GreetingThread("thread-demo");
        subclass.start();
        subclass.join();

        Thread runnable = new Thread(() -> System.out.println("Runnable task: " + Thread.currentThread().getName()), "runnable-demo");
        runnable.start();
        runnable.join();

        Thread direct = new Thread(() -> System.out.println("Direct run: " + Thread.currentThread().getName()), "direct-demo");
        direct.run();
        direct.start();
        direct.join();
        System.out.println("Final thread state: " + direct.getState());
    }

    private static int demonstrateLostUpdate() throws InterruptedException {
        int[] counter = {0};
        CountDownLatch bothRead = new CountDownLatch(2);
        CountDownLatch allowWrite = new CountDownLatch(1);
        Runnable increment = () -> {
            int local = counter[0];
            bothRead.countDown();
            try { allowWrite.await(); }
            catch (InterruptedException ex) { Thread.currentThread().interrupt(); return; }
            counter[0] = local + 1;
        };
        Thread first = new Thread(increment, "counter-A");
        Thread second = new Thread(increment, "counter-B");
        first.start();
        second.start();
        bothRead.await();
        allowWrite.countDown();
        first.join();
        second.join();
        return counter[0];
    }

    private static int synchronizedCount() throws InterruptedException {
        final class Counter {
            private int value;
            synchronized void increment() { value++; }
            synchronized int get() { return value; }
        }
        Counter counter = new Counter();
        Runnable increment = () -> { for (int i = 0; i < 100_000; i++) counter.increment(); };
        Thread first = new Thread(increment);
        Thread second = new Thread(increment);
        first.start(); second.start(); first.join(); second.join();
        return counter.get();
    }

    private static int volatilePublication() throws InterruptedException {
        int[] data = {0};
        publishedReady = false;
        Thread producer = new Thread(() -> {
            data[0] = 42;
            publishedReady = true;
        }, "publisher");
        producer.start();
        while (!publishedReady) Thread.onSpinWait();
        int visible = data[0];
        producer.join();
        return visible;
    }

    private static int atomicCount() throws InterruptedException {
        AtomicInteger counter = new AtomicInteger();
        Runnable increment = () -> { for (int i = 0; i < 100_000; i++) counter.incrementAndGet(); };
        Thread first = new Thread(increment);
        Thread second = new Thread(increment);
        first.start(); second.start(); first.join(); second.join();
        return counter.get();
    }

    private static int lockedValue() {
        ReentrantLock lock = new ReentrantLock();
        int[] value = {0};
        lock.lock();
        try { value[0]++; }
        finally { lock.unlock(); }
        return value[0];
    }

    private static int boundedQueueSum() throws InterruptedException {
        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(2);
        Thread producer = new Thread(() -> {
            try { queue.put(10); queue.put(20); queue.put(-1); }
            catch (InterruptedException ex) { Thread.currentThread().interrupt(); }
        }, "producer");
        producer.start();
        int sum = 0;
        for (int value; (value = queue.take()) != -1;) sum += value;
        producer.join();
        return sum;
    }

    private static boolean barrierCompletes() throws InterruptedException {
        AtomicInteger actionCount = new AtomicInteger();
        CyclicBarrier barrier = new CyclicBarrier(3, actionCount::incrementAndGet);
        Thread[] parties = new Thread[3];
        for (int i = 0; i < parties.length; i++) {
            parties[i] = new Thread(() -> {
                try { barrier.await(); }
                catch (Exception ex) { throw new IllegalStateException(ex); }
            });
            parties[i].start();
        }
        for (Thread party : parties) party.join();
        return actionCount.get() == 1;
    }

    private static int executorResults() throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Future<Integer> first = pool.submit(() -> 6 * 6);
            Future<Integer> second = pool.submit(() -> 7 * 7);
            return first.get() + second.get();
        } finally {
            pool.shutdown();
        }
    }

    private static int futurePipeline() {
        CompletableFuture<Integer> customer = CompletableFuture.completedFuture(10);
        CompletableFuture<Integer> orders = customer.thenCompose(id -> CompletableFuture.completedFuture(id + 5));
        CompletableFuture<Integer> profile = CompletableFuture.completedFuture(20);
        return orders.thenCombine(profile, Integer::sum).join();
    }

    private static int forkJoinSum() {
        return ForkJoinPool.commonPool().invoke(new SumTask(1, 100));
    }

    private static int concurrentMapMerge() {
        ConcurrentHashMap<String, Integer> counts = new ConcurrentHashMap<>();
        counts.merge("Java", 1, Integer::sum);
        counts.merge("Java", 1, Integer::sum);
        return counts.get("Java");
    }

    private static boolean semaphoreBound() {
        Semaphore semaphore = new Semaphore(2);
        boolean first = semaphore.tryAcquire();
        boolean second = semaphore.tryAcquire();
        boolean third = semaphore.tryAcquire();
        semaphore.release(2);
        return first && second && !third && semaphore.availablePermits() == 2;
    }

    private static long highContentionCount() throws InterruptedException {
        LongAdder count = new LongAdder();
        Thread[] workers = new Thread[4];
        for (int i = 0; i < workers.length; i++) {
            workers[i] = new Thread(() -> { for (int n = 0; n < 25_000; n++) count.increment(); });
            workers[i].start();
        }
        for (Thread worker : workers) worker.join();
        return count.sum();
    }

    public static void main(String[] args) throws Exception {
        threadCreation();
        System.out.println("Lost-update result after both threads read zero: " + demonstrateLostUpdate());
        System.out.println("Volatile-published data: " + volatilePublication());
        System.out.println("Synchronized increments: " + synchronizedCount());
        System.out.println("Atomic increments: " + atomicCount());
        System.out.println("ReentrantLock protected value: " + lockedValue());
        System.out.println("Bounded queue sum: " + boundedQueueSum());
        System.out.println("CyclicBarrier action ran once: " + barrierCompletes());
        System.out.println("Future results: " + executorResults());
        System.out.println("CompletableFuture composition: " + futurePipeline());
        System.out.println("ForkJoin sum 1..100: " + forkJoinSum());
        System.out.println("ConcurrentHashMap merge count: " + concurrentMapMerge());
        System.out.println("LongAdder sum after four workers: " + highContentionCount());
        System.out.println("Semaphore permit invariant: " + semaphoreBound());
    }
}
