package edu.knowledgehub.student.entity;
import jakarta.persistence.*;
@Entity @Table(name="courses")
public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=160) private String name;
 @Column(nullable=false,unique=true,length=20) private String code;
 @Column(nullable=false) private int capacity=30;
 @Column(name="seats_taken",nullable=false) private int seatsTaken;
 @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="department_id") private Department department;
 @Version private long version;
 protected Course() {} public Course(String name,String code){rename(name,code);}
 public void rename(String name,String code){this.name=name;this.code=code;}
 public void setDepartment(Department department){this.department=department;}
 public Long getId(){return id;} public String getName(){return name;} public String getCode(){return code;} public Department getDepartment(){return department;}
}
