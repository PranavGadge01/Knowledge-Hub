import java.lang.ref.SoftReference;

public class SoftDemo {

    public static void main(String[] args) {

        SoftReference<byte[]> reference =
            new SoftReference<>(new byte[1024]);

        byte[] data = reference.get();

        if (data != null) {
            System.out.println("Data available");

        } else {

            System.out.println("Recreate data");
        }
    }
}
