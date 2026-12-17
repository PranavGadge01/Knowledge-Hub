import java.util.ArrayList;
import java.util.List;

class Teacher {

    private final String name;

    Teacher(String name) {

        this.name = name;
    }

    String getName() {
        return name;
    }
}

class Department {

    private final String name;

    private final List<Teacher> teachers =
        new ArrayList<>();

    Department(String name) {

        this.name = name;
    }

    void addTeacher(Teacher teacher) {

        teachers.add(teacher);
    }

    void display() {

        System.out.println("Department: " + name);

        for (Teacher teacher : teachers) {

            System.out.println(teacher.getName());
        }
    }
}

public class AggregationDemo {

    public static void main(String[] args) {

        Teacher t1 = new Teacher("Sharma");

        Teacher t2 = new Teacher("Patel");

        Department department =
            new Department("Information Technology");

        department.addTeacher(t1);
        department.addTeacher(t2);

        department.display();
    }
}
