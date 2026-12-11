-- Fresh empty practice schema
CREATE TABLE book (id INT PRIMARY KEY, title VARCHAR(80) NOT NULL) ENGINE=InnoDB;
CREATE TABLE loan (id INT PRIMARY KEY, book_id INT NOT NULL, borrower VARCHAR(80) NOT NULL, FOREIGN KEY (book_id) REFERENCES book(id)) ENGINE=InnoDB;
INSERT INTO book VALUES (1,'Java'),(2,'SQL');
INSERT INTO loan VALUES (1,1,'Ana'),(2,1,'Ben');
SELECT b.title,COUNT(l.id) FROM book b LEFT JOIN loan l ON b.id=l.book_id GROUP BY b.id,b.title ORDER BY b.id;
-- Expected: Java | 2
-- SQL | 0