package edu.knowledgehub.student.entity;
import jakarta.persistence.*;
import java.util.*;
@Entity @Table(name="departments")
public class Department {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true,length=100) private String name;
 @Column(nullable=false,unique=true,length=40) private String code;
 @Version private long version;
 @OneToMany(mappedBy="department") private List<Student> students=new ArrayList<>();
 protected Department() {}
 public Department(String name,String code){rename(name,code);}
 public void rename(String name,String code){this.name=name;this.code=code;}
 public Long getId(){return id;} public String getName(){return name;} public String getCode(){return code;} public long getVersion(){return version;} public List<Student> getStudents(){return students;}
 public void addStudent(Student student){students.add(student);student.setDepartment(this);}
}
