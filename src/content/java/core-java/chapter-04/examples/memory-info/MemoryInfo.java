public class MemoryInfo {

    public static void main(String[] args) {

        Runtime runtime = Runtime.getRuntime();

        long total = runtime.totalMemory();

        long free = runtime.freeMemory();

        long used = total - free;

        long max = runtime.maxMemory();

        printMemory("Current total", total);
        printMemory("Free", free);
        printMemory("Used", used);
        printMemory("Maximum", max);
    }

    static void printMemory(
            String label,
            long bytes) {
        double mib = bytes / 1048576.0;

        System.out.printf(
            "%s: %.2f MiB%n",
            label,
            mib
        );
    }
}
