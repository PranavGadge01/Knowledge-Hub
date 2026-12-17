package edu.knowledgehub.student.model;
public record User(long id, String email, String passwordHash, String role) {}
