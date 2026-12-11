package academy.service;
import academy.dao.StudentDao; import academy.model.Student; import java.sql.SQLException; import java.util.List;
public final class StudentService {
 private final StudentDao dao;
 public StudentService(StudentDao dao){this.dao=dao;}
 private void check(int id){if(id<=0)throw new IllegalArgumentException("ID must be positive");}
 public boolean add(int id,String name,String course)throws SQLException{return dao.add(new Student(id,name,course));}
 public List<Student> all()throws SQLException{return dao.all();}
 public Student find(int id)throws SQLException{check(id);return dao.find(id);}
 public boolean update(int id,String name,String course)throws SQLException{return dao.update(new Student(id,name,course));}
 public boolean delete(int id)throws SQLException{check(id);return dao.delete(id);}
}
