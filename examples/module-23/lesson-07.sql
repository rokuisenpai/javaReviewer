-- Run in a fresh, empty practice schema; do not run against production.
CREATE TABLE course (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE student (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(80) NOT NULL, score DECIMAL(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100), course_id INT NOT NULL, FOREIGN KEY (course_id) REFERENCES course(id)) ENGINE=InnoDB;
INSERT INTO course VALUES (1,'Java'),(2,'SQL');
INSERT INTO student (id,name,score,course_id) VALUES (1,'Ana',90,1),(2,'Ben',75,2);
CREATE TABLE payment (id INT PRIMARY KEY, amount DECIMAL(10,2), paid DATE);
INSERT INTO payment VALUES (1,125.50,'2026-01-01');
SELECT id,amount,paid FROM payment;
-- Expected: 1 | 125.50 | 2026-01-01
