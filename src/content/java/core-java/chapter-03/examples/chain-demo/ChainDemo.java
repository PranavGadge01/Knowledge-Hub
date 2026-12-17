class Student {

    int rollNumber;
    String name;

    Student() {

        this(0, "Unknown");

        System.out.println("No-argument constructor");
    }

    Student(int rollNumber) {
        this(rollNumber, "Unknown");

        System.out.println("One-argument constructor");
    }

    Student(int rollNumber, String name) {

        this.rollNumber = rollNumber;
        this.name = name;

        System.out.println("Two-argument constructor");
    }
}

public class ChainDemo {

    public static void main(String[] args) {

        Student s = new Student(101);
    }
}
