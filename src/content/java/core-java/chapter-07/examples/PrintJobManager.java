import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.Set;

/** Deterministic, in-memory print queue. Lower numeric priority runs first. Java 17. */
public final class PrintJobManager {
    enum State { QUEUED, PRINTING, COMPLETE, CANCELLED }

    static final class Job {
        final String id;
        final int priority;
        final int pages;
        int completedPages;
        State state = State.QUEUED;
        Job(String id, int priority, int pages) {
            this.id = id; this.priority = priority; this.pages = pages;
        }
        @Override public String toString() {
            return id + " priority=" + priority + " pages=" + completedPages + "/" + pages + " state=" + state;
        }
    }

    private final Map<String, Job> jobs = new HashMap<>();
    private final Set<String> ids = new HashSet<>();
    private final PriorityQueue<Job> queue = new PriorityQueue<>(
            Comparator.comparingInt((Job job) -> job.priority).thenComparing(job -> job.id));
    private Job current;

    public boolean submit(String id, int priority, int pages) {
        if (id == null || id.isBlank()) throw new IllegalArgumentException("Job ID is required");
        if (priority < 1 || priority > 9) throw new IllegalArgumentException("Priority must be 1–9");
        if (pages < 1 || pages > 10_000) throw new IllegalArgumentException("Pages must be 1–10000");
        if (!ids.add(id)) return false;
        Job job = new Job(id, priority, pages);
        jobs.put(id, job);
        queue.add(job);
        return true;
    }

    public Job startNext() {
        if (current != null && current.state == State.PRINTING) return current;
        current = queue.poll();
        if (current != null) current.state = State.PRINTING;
        return current;
    }

    public State printOnePage() {
        if (current == null || current.state != State.PRINTING) {
            throw new IllegalStateException("Start a job before printing");
        }
        current.completedPages++;
        if (current.completedPages == current.pages) {
            current.state = State.COMPLETE;
            current = null;
        }
        return current == null ? State.COMPLETE : State.PRINTING;
    }

    public boolean cancel(String id) {
        Job job = jobs.get(id);
        if (job == null || job.state == State.COMPLETE || job.state == State.CANCELLED) return false;
        if (job == current) current = null;
        queue.remove(job);
        job.state = State.CANCELLED;
        return true;
    }

    public List<Job> jobsInIdOrder() {
        return jobs.values().stream().sorted(Comparator.comparing(job -> job.id)).toList();
    }

    public int queuedCount() { return queue.size(); }
    public long completedJobs() { return jobs.values().stream().filter(job -> job.state == State.COMPLETE).count(); }
    public long completedPages() { return jobs.values().stream().mapToLong(job -> job.completedPages).sum(); }

    public static void main(String[] args) {
        PrintJobManager manager = new PrintJobManager();
        manager.submit("JOB-2", 2, 2);
        manager.submit("JOB-1", 1, 1);
        System.out.println("duplicate accepted: " + manager.submit("JOB-1", 1, 1));
        while (manager.queuedCount() > 0 || manager.current != null) {
            Job job = manager.current == null ? manager.startNext() : manager.current;
            if (job == null) break;
            manager.printOnePage();
        }
        manager.jobsInIdOrder().forEach(System.out::println);
        System.out.println("completed jobs=" + manager.completedJobs() + ", completed pages=" + manager.completedPages());
    }
}
