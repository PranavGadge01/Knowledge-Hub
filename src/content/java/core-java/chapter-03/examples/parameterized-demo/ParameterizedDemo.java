class Student {

    int rollNumber;
    String name;

    Student(int roll, String studentName) {

        rollNumber = roll;
        name = studentName;
    }

    void display() {

        System.out.println(
            rollNumber + " " + name
        );
    }
}

public class ParameterizedDemo {

    public static void main(String[] args) {

        Student s1 = new Student(101, "Amit");

        Student s2 = new Student(102, "Neha");

        s1.display();
        s2.display();
    }
}
