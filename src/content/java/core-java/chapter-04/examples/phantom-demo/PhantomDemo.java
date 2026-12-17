import java.lang.ref.PhantomReference;
import java.lang.ref.Reference;
import java.lang.ref.ReferenceQueue;

public class PhantomDemo {

    public static void main(String[] args)
            throws InterruptedException {

        ReferenceQueue<Object> queue =
            new ReferenceQueue<>();

        Object object = new Object();

        PhantomReference<Object> phantom =
            new PhantomReference<>(object, queue);

        System.out.println(phantom.get());
        object = null;
        System.gc();

        Reference<?> notification =
            queue.remove(1000);

        if (notification == phantom) {

            System.out.println(
                "Phantom reference received"
            );

        } else {

            System.out.println(
                "No notification observed"
            );
        }
    }
}
