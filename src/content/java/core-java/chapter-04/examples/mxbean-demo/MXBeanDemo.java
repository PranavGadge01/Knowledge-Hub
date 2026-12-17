import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;

public class MXBeanDemo {

    public static void main(String[] args) {

        MemoryMXBean memory =
            ManagementFactory.getMemoryMXBean();

        System.out.println("Heap:");

        System.out.println(
            memory.getHeapMemoryUsage()
        );

        System.out.println("Non-heap:");

        System.out.println(
            memory.getNonHeapMemoryUsage()
        );
    }
}
