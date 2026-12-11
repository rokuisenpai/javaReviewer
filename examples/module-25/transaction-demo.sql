USE academy_capstone;
-- Run only in a disposable training database with ID 999 unused.
START TRANSACTION;
INSERT INTO student VALUES(999,'Demo','Java');
UPDATE student SET course='SQL' WHERE id=999;
ROLLBACK;
SELECT COUNT(*) FROM student WHERE id=999; -- expected 0
