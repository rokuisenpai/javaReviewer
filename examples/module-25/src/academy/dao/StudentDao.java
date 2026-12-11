package academy.dao;
import academy.model.Student; import java.sql.SQLException; import java.util.List;
public interface StudentDao {
 boolean add(Student s) throws SQLException;
 List<Student> all() throws SQLException;
 Student find(int id) throws SQLException;
 boolean update(Student s) throws SQLException;
 boolean delete(int id) throws SQLException;
}
