package edu.knowledgehub.student.entity;
import jakarta.persistence.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=120) private String name;
 @Column(nullable=false,unique=true,length=254) private String email;
 @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="department_id",nullable=false) private Department department;
 @Version private long version;
 protected Student() {}
 public Student(String name,String email){rename(name,email);}
 public void rename(String name,String email){this.name=name;this.email=email;}
 public void setDepartment(Department department){this.department=department;}
 public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;} public Department getDepartment(){return department;} public long getVersion(){return version;}
}
