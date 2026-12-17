CREATE DATABASE IF NOT EXISTS java_master_notes;
USE java_master_notes;
CREATE TABLE IF NOT EXISTS departments (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(100) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS students (id BIGINT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(120) NOT NULL, email VARCHAR(254) NOT NULL UNIQUE, department_id BIGINT NOT NULL, CONSTRAINT fk_student_department FOREIGN KEY (department_id) REFERENCES departments(id)) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS courses (id BIGINT PRIMARY KEY AUTO_INCREMENT, code VARCHAR(20) NOT NULL UNIQUE, title VARCHAR(160) NOT NULL, capacity INT NOT NULL CHECK (capacity > 0), seats_taken INT NOT NULL DEFAULT 0, CHECK (seats_taken >= 0 AND seats_taken <= capacity)) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS enrollments (student_id BIGINT NOT NULL, course_id BIGINT NOT NULL, enrolled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (student_id, course_id), FOREIGN KEY (student_id) REFERENCES students(id), FOREIGN KEY (course_id) REFERENCES courses(id)) ENGINE=InnoDB;
INSERT IGNORE INTO departments (id, name) VALUES (1, 'Computer Science'), (2, 'Business');
INSERT IGNORE INTO courses (id, code, title, capacity, seats_taken) VALUES (1, 'CS101', 'Programming Fundamentals', 30, 0), (2, 'DB201', 'Database Systems', 25, 0);
INSERT IGNORE INTO students (id, name, email, department_id) VALUES (1, 'Asha Rao', 'asha@example.edu', 1), (2, 'Ravi Shah', 'ravi@example.edu', 2);
