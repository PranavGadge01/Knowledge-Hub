class Student {

    int rollNumber;
    String name;

    Student(int rollNumber, String name) {

        this.rollNumber = rollNumber;
        this.name = name;
    }

    Student(Student other) {

        this(other.rollNumber, other.name);
    }
}

public class CopyDemo {

    public static void main(String[] args) {

        Student s1 = new Student(101, "Ram");

        Student s2 = new Student(s1);

        s2.name = "Rahul";

        System.out.println(s1.name);
        System.out.println(s2.name);
        System.out.println(s1 == s2);
    }
}
