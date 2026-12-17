package edu.knowledgehub.student.entity;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
@Entity @Table(name="enrollments",uniqueConstraints=@UniqueConstraint(columnNames={"student_id","course_id"}))
public class Enrollment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="student_id",nullable=false) private Student student;
 @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="course_id",nullable=false) private Course course;
 @Column(name="enrolled_at",nullable=false) private LocalDateTime enrolledOn;
 private Integer grade;
 @Version private long version;
 protected Enrollment() {}
 public Enrollment(Student student,Course course,LocalDate date){this.student=student;this.course=course;this.enrolledOn=date.atStartOfDay();}
 public Long getId(){return id;} public Student getStudent(){return student;} public Course getCourse(){return course;} public LocalDateTime getEnrolledOn(){return enrolledOn;} public Integer getGrade(){return grade;}
 public void grade(int grade){if(grade<0||grade>100)throw new IllegalArgumentException("Grade must be 0–100");this.grade=grade;}
}
