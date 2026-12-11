-- Run in a fresh database. SQLite: enable foreign keys before transactions.
PRAGMA foreign_keys=ON;
CREATE TABLE book (id INTEGER PRIMARY KEY, title VARCHAR(50) NOT NULL, copies INTEGER CHECK (copies >= 0));
INSERT INTO book VALUES (1,'Java',3),(2,'SQL',2),(3,'UML',0);
SELECT title, copies FROM book WHERE copies > 0 ORDER BY id;
-- Expected rows:
-- Java | 3
-- SQL | 2
