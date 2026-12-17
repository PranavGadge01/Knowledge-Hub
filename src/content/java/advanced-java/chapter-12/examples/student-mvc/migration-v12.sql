-- Chapter 12 migration from the Chapter 10 java_master_notes schema.
USE java_master_notes;
ALTER TABLE departments ADD COLUMN code VARCHAR(40) NULL;
UPDATE departments SET code = CONCAT('D', id) WHERE code IS NULL;
ALTER TABLE departments MODIFY code VARCHAR(40) NOT NULL;
ALTER TABLE departments ADD CONSTRAINT uq_department_code UNIQUE (code);
ALTER TABLE courses CHANGE COLUMN title name VARCHAR(160) NOT NULL;
ALTER TABLE courses ADD COLUMN department_id BIGINT NULL;
ALTER TABLE courses ADD CONSTRAINT fk_course_department FOREIGN KEY (department_id) REFERENCES departments(id);
CREATE TABLE IF NOT EXISTS users (id BIGINT PRIMARY KEY AUTO_INCREMENT, email VARCHAR(254) NOT NULL UNIQUE, password_hash VARCHAR(400) NOT NULL, role VARCHAR(16) NOT NULL DEFAULT 'STUDENT');
-- Existing students retain their Chapter 10 department and email (VARCHAR(254)).
-- Register through the application to create a user/student pair. Promote a local account explicitly:
-- UPDATE users SET role='ADMIN' WHERE email='your-local-admin@example.test';
