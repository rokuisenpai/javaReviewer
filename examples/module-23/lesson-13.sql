-- Run in a fresh, empty practice schema; do not run against production.
CREATE TABLE course (id INT PRIMARY KEY, name VARCHAR(50) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE student (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(80) NOT NULL, score DECIMAL(5,2) NOT NULL CHECK (score BETWEEN 0 AND 100), course_id INT NOT NULL, FOREIGN KEY (course_id) REFERENCES course(id)) ENGINE=InnoDB;
INSERT INTO course VALUES (1,'Java'),(2,'SQL');
INSERT INTO student (id,name,score,course_id) VALUES (1,'Ana',90,1),(2,'Ben',75,2);
START TRANSACTION;
INSERT INTO student (name,score,course_id) VALUES ('Cara',85,1);
UPDATE student SET score=88 WHERE id=3;
DELETE FROM student WHERE id=2;
COMMIT;
SELECT id,name,score FROM student ORDER BY id;
-- Expected: 1 | Ana | 90.00
-- 3 | Cara | 88.00
