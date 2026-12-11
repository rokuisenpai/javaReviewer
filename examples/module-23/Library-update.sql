CREATE TABLE book (id INT PRIMARY KEY, title VARCHAR(80) NOT NULL) ENGINE=InnoDB;
CREATE TABLE loan (id INT PRIMARY KEY, book_id INT NOT NULL, borrower VARCHAR(80) NOT NULL, FOREIGN KEY (book_id) REFERENCES book(id)) ENGINE=InnoDB;
INSERT INTO book VALUES (1,'Java'),(2,'SQL');
INSERT INTO loan VALUES (1,1,'Ana'),(2,1,'Ben');
UPDATE loan SET borrower='Dan' WHERE id=2; SELECT borrower FROM loan WHERE id=2;
-- Expected: Dan