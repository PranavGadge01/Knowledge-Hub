import java.util.ArrayDeque;
import java.lang.management.ManagementFactory;

public class MemoryLab {

    private static final ArrayDeque<byte[]> retained =
        new ArrayDeque<>();

    private static final int BLOCK =
        256 * 1024;

    public static void main(String[] args)
            throws Exception {

        boolean bounded =
            args.length == 0
            || !args[0].equals("grow");
        int rounds =
            args.length > 1
            ? Integer.parseInt(args[1])
            : 80;

        System.out.println(
            "PID: " + ProcessHandle.current().pid()
        );

        for (int i = 1; i <= rounds; i++) {

            // Simulate an incoming request

            retained.addLast(new byte[BLOCK]);

            // Apply retention policy

            if (bounded && retained.size() > 8) {

                retained.removeFirst();
            }

            // Observe memory after every 10 requests

            if (i % 10 == 0) {

                long used = ManagementFactory
                    .getMemoryMXBean()
                    .getHeapMemoryUsage()
                    .getUsed();

                System.out.printf(
                    java.util.Locale.ROOT,
                    "round=%d retained=%d "
                    + "payload=%.2f MiB "
                    + "heapUsed=%.2f MiB%n",

                    i,

                    retained.size(),
                    retained.size()
                        * (double) BLOCK / 1048576,

                    used / 1048576.0
                );
            }

            Thread.sleep(50);
        }

        System.out.println(
            "Holding for inspection; press Enter to clear."
        );

        System.in.read();

        retained.clear();

        System.out.println(
            "Retained blocks: " + retained.size()
        );
    }
}
