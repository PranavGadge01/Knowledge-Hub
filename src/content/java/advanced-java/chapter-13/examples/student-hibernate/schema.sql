-- Fresh Chapter 12 schema for a new local database. The migration-v12.sql file is preferred when continuing Chapter 10.
CREATE DATABASE IF NOT EXISTS java_master_notes;
USE java_master_notes;
CREATE TABLE IF NOT EXISTS departments (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(100) NOT NULL UNIQUE, code VARCHAR(40) NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS students (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120) NOT NULL, email VARCHAR(254) NOT NULL UNIQUE, department_id BIGINT NOT NULL, FOREIGN KEY (department_id) REFERENCES departments(id));
CREATE TABLE IF NOT EXISTS courses (id BIGINT PRIMARY KEY AUTO_INCREMENT, code VARCHAR(20) NOT NULL UNIQUE, name VARCHAR(160) NOT NULL, capacity INT NOT NULL CHECK (capacity > 0), seats_taken INT NOT NULL DEFAULT 0, CHECK (seats_taken >= 0 AND seats_taken <= capacity), department_id BIGINT NULL, FOREIGN KEY (department_id) REFERENCES departments(id));
CREATE TABLE IF NOT EXISTS enrollments (student_id BIGINT NOT NULL, course_id BIGINT NOT NULL, enrolled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (student_id, course_id), FOREIGN KEY (student_id) REFERENCES students(id), FOREIGN KEY (course_id) REFERENCES courses(id));
CREATE TABLE IF NOT EXISTS users (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(254) NOT NULL UNIQUE, password_hash VARCHAR(400) NOT NULL, role VARCHAR(16) NOT NULL DEFAULT 'STUDENT');
INSERT IGNORE INTO departments (id, name, code) VALUES (1, 'Computer Science', 'CS'), (2, 'Business', 'BUS');
INSERT IGNORE INTO courses (id, code, name, capacity, seats_taken, department_id) VALUES (1, 'CS101', 'Programming Fundamentals', 30, 0, 1), (2, 'DB201', 'Database Systems', 25, 0, 2);
INSERT IGNORE INTO students (id, name, email, department_id) VALUES (1, 'Asha Rao', 'asha@example.edu', 1), (2, 'Ravi Shah', 'ravi@example.edu', 2);
