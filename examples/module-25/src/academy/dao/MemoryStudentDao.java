package academy.dao;
import academy.model.Student; import java.util.*;
public final class MemoryStudentDao implements StudentDao {
 private final Map<Integer,Student> rows=new TreeMap<>();
 public boolean add(Student s){return rows.putIfAbsent(s.getId(),s)==null;}
 public List<Student> all(){return new ArrayList<>(rows.values());}
 public Student find(int id){return rows.get(id);}
 public boolean update(Student s){return rows.replace(s.getId(),s)!=null;}
 public boolean delete(int id){return rows.remove(id)!=null;}
}
