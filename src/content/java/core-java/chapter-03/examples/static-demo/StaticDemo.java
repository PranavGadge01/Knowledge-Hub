class Student {

    static int count = 0;

    String name;

    Student(String name) {

        this.name = name;

        count++;
    }
}

public class StaticDemo {

    public static void main(String[] args) {

        new Student("Amit");

        new Student("Neha");

        new Student("Rahul");

        System.out.println(Student.count);
    }
}
