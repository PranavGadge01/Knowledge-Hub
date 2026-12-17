final class Student {

    private final int rollNumber;

    Student(int rollNumber) {

        this.rollNumber = rollNumber;
    }

    @Override
    public boolean equals(Object obj) {

        if (this == obj) {

            return true;
        }

        if (!(obj instanceof Student other)) {
            return false;
        }

        return rollNumber == other.rollNumber;
    }

    @Override
    public int hashCode() {

        return Integer.hashCode(rollNumber);
    }
}

public class EqualityDemo {

    public static void main(String[] args) {

        Student a = new Student(101);

        Student b = new Student(101);

        System.out.println(a == b);

        System.out.println(a.equals(b));

        System.out.println(
            a.hashCode() == b.hashCode()
        );
    }
}
