package edu.knowledgehub.student.entity;
import jakarta.persistence.*;
@Entity @Table(name="users")
public class Account {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true,length=254) private String email;
 @Column(name="password_hash",nullable=false,length=400) private String passwordHash;
 @Column(nullable=false,length=16) private String role;
 protected Account() {}
 public Account(String email,String hash){this.email=email;this.passwordHash=hash;this.role="STUDENT";}
 public Long getId(){return id;} public String getEmail(){return email;} public String getPasswordHash(){return passwordHash;} public String getRole(){return role;}
}
