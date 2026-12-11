-- Run in a fresh database. SQLite: enable foreign keys before transactions.
PRAGMA foreign_keys=ON;
CREATE TABLE course (id INTEGER PRIMARY KEY, name VARCHAR(50) NOT NULL);
CREATE TABLE student (id INTEGER PRIMARY KEY, name VARCHAR(50) NOT NULL, score INTEGER CHECK (score BETWEEN 0 AND 100), course_id INTEGER NOT NULL REFERENCES course(id));
INSERT INTO course VALUES (1,'Java'),(2,'SQL'),(3,'UML');
INSERT INTO student VALUES (1,'Ana',90,1),(2,'Ben',70,1),(3,'Cara',80,2),(4,'Dan',90,2);
SELECT c.name, COUNT(s.id) FROM course c LEFT JOIN student s ON c.id=s.course_id GROUP BY c.id,c.name ORDER BY c.id;
-- Expected rows:
-- Java | 2
-- SQL | 2
-- UML | 0
