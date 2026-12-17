import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.Future;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.Semaphore;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

/** Bounded Java 17 print service with unique IDs, workers and printer permits. */
public final class ConcurrentPrintManager {
    enum State { QUEUED, PRINTING, COMPLETE, FAILED, CANCELLED, REJECTED }
    record Job(String id, int pages) { }

    private final ThreadPoolExecutor workers = new ThreadPoolExecutor(
            3, 3, 0L, TimeUnit.MILLISECONDS, new LinkedBlockingQueue<>(10),
            new ThreadPoolExecutor.AbortPolicy());
    private final Semaphore printerPermits = new Semaphore(3);
    private final ConcurrentMap<String, State> states = new ConcurrentHashMap<>();
    private final ConcurrentMap<String, Integer> jobPages = new ConcurrentHashMap<>();
    private final List<Future<?>> tasks = new ArrayList<>();
    private final AtomicInteger completedPages = new AtomicInteger();
    private final AtomicInteger completedJobs = new AtomicInteger();

    public synchronized boolean submit(Job job) {
        if (job.id() == null || job.id().isBlank() || job.pages() < 1 || job.pages() > 100) {
            throw new IllegalArgumentException("Each job needs an ID and 1–100 pages");
        }
        if (states.putIfAbsent(job.id(), State.QUEUED) != null) return false;
        jobPages.put(job.id(), job.pages());
        try {
            tasks.add(workers.submit(() -> print(job)));
            return true;
        } catch (RejectedExecutionException ex) {
            states.put(job.id(), State.REJECTED);
            return false;
        }
    }

    private void print(Job job) {
        boolean acquired = false;
        try {
            printerPermits.acquire();
            acquired = true;
            states.put(job.id(), State.PRINTING);
            for (int page = 0; page < job.pages(); page++) {
                if (Thread.currentThread().isInterrupted()) throw new InterruptedException("Print cancelled");
                completedPages.incrementAndGet();
            }
            states.put(job.id(), State.COMPLETE);
            completedJobs.incrementAndGet();
        } catch (InterruptedException ex) {
            states.put(job.id(), State.CANCELLED);
            Thread.currentThread().interrupt();
        } catch (RuntimeException ex) {
            states.put(job.id(), State.FAILED);
            throw ex;
        } finally {
            if (acquired) printerPermits.release();
        }
    }

    public Map<String, State> states() { return Map.copyOf(states); }
    public int completedPages() { return completedPages.get(); }
    public int completedJobs() { return completedJobs.get(); }
    public int availablePrinters() { return printerPermits.availablePermits(); }
    public int queuedTasks() { return workers.getQueue().size(); }
    public int activeWorkers() { return workers.getActiveCount(); }

    public void await() throws InterruptedException {
        for (Future<?> task : List.copyOf(tasks)) {
            try { task.get(); }
            catch (java.util.concurrent.ExecutionException ex) {
                throw new IllegalStateException("A print task failed", ex.getCause());
            }
        }
    }

    public void shutdown() throws InterruptedException {
        workers.shutdown();
        if (!workers.awaitTermination(5, TimeUnit.SECONDS)) {
            workers.shutdownNow();
            if (!workers.awaitTermination(5, TimeUnit.SECONDS)) {
                throw new IllegalStateException("Print workers did not terminate");
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        ConcurrentPrintManager manager = new ConcurrentPrintManager();
        try {
            List<Job> demo = List.of(new Job("P-1", 3), new Job("P-2", 2),
                    new Job("P-3", 4), new Job("P-4", 1));
            for (Job job : demo) System.out.println("accepted " + job.id() + ": " + manager.submit(job));
            System.out.println("duplicate P-1: " + manager.submit(new Job("P-1", 1)));
            manager.await();
            manager.states().entrySet().stream().sorted(Map.Entry.comparingByKey())
                    .forEach(entry -> System.out.println(entry.getKey() + "=" + entry.getValue()));
            System.out.println("completed jobs=" + manager.completedJobs());
            System.out.println("completed pages=" + manager.completedPages());
            System.out.println("printer permits available=" + manager.availablePrinters());
        } finally {
            manager.shutdown();
        }
    }
}
