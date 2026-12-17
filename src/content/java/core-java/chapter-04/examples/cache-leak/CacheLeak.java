import java.util.ArrayList;
import java.util.List;

public class CacheLeak {

    private static final List<byte[]> cache =
        new ArrayList<>();

    static void processRequest() {

        cache.add(new byte[1024 * 1024]);
    }
}
