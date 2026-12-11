package academy.dao;
import academy.model.Student; import java.sql.*; import java.util.*;
public final class JdbcStudentDao implements StudentDao {
 private final String url,user,password;
 public JdbcStudentDao(String url,String user,String password){this.url=url;this.user=user;this.password=password;}
 private Connection open() throws SQLException {return DriverManager.getConnection(url,user,password);}
 private Student read(ResultSet rs) throws SQLException {return new Student(rs.getInt("id"),rs.getString("name"),rs.getString("course"));}
 public boolean add(Student s) throws SQLException {try(Connection c=open(); PreparedStatement q=c.prepareStatement("INSERT INTO student(id,name,course) VALUES(?,?,?)")){q.setInt(1,s.getId());q.setString(2,s.getName());q.setString(3,s.getCourse());return q.executeUpdate()==1;} catch(SQLException e){if(e.getErrorCode()==1062)return false;throw e;}}
 public List<Student> all() throws SQLException {List<Student> result=new ArrayList<>();try(Connection c=open();PreparedStatement q=c.prepareStatement("SELECT id,name,course FROM student ORDER BY id");ResultSet rs=q.executeQuery()){while(rs.next())result.add(read(rs));}return result;}
 public Student find(int id) throws SQLException {try(Connection c=open();PreparedStatement q=c.prepareStatement("SELECT id,name,course FROM student WHERE id=?")){q.setInt(1,id);try(ResultSet rs=q.executeQuery()){return rs.next()?read(rs):null;}}}
 public boolean update(Student s) throws SQLException {try(Connection c=open();PreparedStatement q=c.prepareStatement("UPDATE student SET name=?,course=? WHERE id=?")){q.setString(1,s.getName());q.setString(2,s.getCourse());q.setInt(3,s.getId());return q.executeUpdate()>0;}}
 public boolean delete(int id) throws SQLException {try(Connection c=open();PreparedStatement q=c.prepareStatement("DELETE FROM student WHERE id=?")){q.setInt(1,id);return q.executeUpdate()>0;}}
}
