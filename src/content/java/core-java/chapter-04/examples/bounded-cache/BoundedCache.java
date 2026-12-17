import java.util.ArrayDeque;

class BoundedCache {

    private static final int MAX_ENTRIES = 10;

    private final ArrayDeque<byte[]> cache =
        new ArrayDeque<>();

    void add(byte[] data) {

        if (cache.size() >= MAX_ENTRIES) {

            cache.removeFirst();
        }

        cache.addLast(data);
    }
}
