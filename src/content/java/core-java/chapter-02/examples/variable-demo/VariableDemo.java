class Student {
    int rollNumber;
    String name;
    static String college = "SPIT";

    void display() {
        String message = "Student details";
        System.out.println(message);
        System.out.println(rollNumber);
        System.out.println(name);
        System.out.println(college);
    }
}

public class VariableDemo {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.rollNumber = 101;
        s1.name = "Amit";

        Student s2 = new Student();
        s2.rollNumber = 102;
        s2.name = "Neha";

        s1.display();
        s2.display();
    }
}
