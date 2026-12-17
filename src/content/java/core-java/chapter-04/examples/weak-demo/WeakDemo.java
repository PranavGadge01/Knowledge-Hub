import java.lang.ref.WeakReference;

public class WeakDemo {

    public static void main(String[] args)
            throws InterruptedException {

        Object object = new Object();

        WeakReference<Object> weak =
            new WeakReference<>(object);

        System.out.println(
            "Before: " + (weak.get() != null)
        );

        object = null;
        System.gc();

        Thread.sleep(200);

        System.out.println(
            "After: " + (weak.get() != null)
        );
    }
}
