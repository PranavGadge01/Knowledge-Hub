class Student {

    int rollNumber;
    String name;

    void display() {

        System.out.println(
            rollNumber + ": " + name
        );
    }

    void study() {
        System.out.println(name + " is studying");
    }
}

public class StudentDemo {

    public static void main(String[] args) {

        Student s1 = new Student();

        s1.rollNumber = 101;
        s1.name = "Amit";

        Student s2 = new Student();

        s2.rollNumber = 102;
        s2.name = "Neha";

        s1.display();
        s2.display();

        s1.study();
        s2.study();
    }
}
