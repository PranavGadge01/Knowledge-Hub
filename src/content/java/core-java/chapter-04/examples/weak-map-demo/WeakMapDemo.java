import java.util.Map;
import java.util.WeakHashMap;

public class WeakMapDemo {

    public static void main(String[] args)
            throws InterruptedException {
        Map<Object, String> map =
            new WeakHashMap<>();

        Object key = new Object();

        map.put(key, "Student metadata");

        System.out.println(map.size());

        key = null;
        System.gc();

        Thread.sleep(200);

        System.out.println(map.size());
    }
}
