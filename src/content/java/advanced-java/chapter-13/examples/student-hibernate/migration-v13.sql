-- Apply once after Chapter 12 schema.sql, before starting the Hibernate WAR.
USE java_master_notes;
ALTER TABLE students ADD COLUMN version BIGINT NOT NULL DEFAULT 0;
ALTER TABLE courses ADD COLUMN version BIGINT NOT NULL DEFAULT 0;
ALTER TABLE departments ADD COLUMN version BIGINT NOT NULL DEFAULT 0;
-- Retain the original Chapter 10 enrollment rows and timestamps.
ALTER TABLE enrollments ADD COLUMN id BIGINT NOT NULL AUTO_INCREMENT UNIQUE;
ALTER TABLE enrollments DROP PRIMARY KEY, ADD PRIMARY KEY(id),
 ADD CONSTRAINT uq_enrollment_pair UNIQUE(student_id,course_id),
 ADD COLUMN grade INT NULL, ADD COLUMN version BIGINT NOT NULL DEFAULT 0,
 ADD CONSTRAINT ck_grade CHECK (grade IS NULL OR grade BETWEEN 0 AND 100);
