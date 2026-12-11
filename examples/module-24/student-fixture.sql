CREATE DATABASE IF NOT EXISTS academy_jdbc;
USE academy_jdbc;
-- Dedicated disposable learning table only.
DROP TABLE IF EXISTS student;
CREATE TABLE student(id INT PRIMARY KEY, name VARCHAR(100) NOT NULL) ENGINE=InnoDB;
INSERT INTO student VALUES (1,'Ana'),(2,'Ben');
