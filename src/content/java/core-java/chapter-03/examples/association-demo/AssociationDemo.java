class Student {

    private final String name;

    Student(String name) {

        this.name = name;
    }

    String getName() {
        return name;
    }
}

class Teacher {

    void teach(Student student) {

        System.out.println(
            "Teaching " + student.getName()
        );
    }
}

public class AssociationDemo {

    public static void main(String[] args) {

        Student student = new Student("Amit");

        Teacher teacher = new Teacher();

        teacher.teach(student);
    }
}
