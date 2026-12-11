import java.sql.*;
public class Example {
 public static void main(String[] args) throws Exception {
 String url="jdbc:mysql://localhost:3306/academy_jdbc";
 String user=System.getenv("DB_USER"), password=System.getenv("DB_PASSWORD");
 if(user==null || password==null) throw new IllegalStateException("Set DB_USER and DB_PASSWORD");
 try(Connection c=DriverManager.getConnection(url,user,password)){
 c.setAutoCommit(false); try { try(PreparedStatement p=c.prepareStatement("INSERT INTO student(id,name) VALUES (?,?)")){p.setInt(1,3);p.setString(2,"Cara");p.executeUpdate();} try(PreparedStatement p=c.prepareStatement("UPDATE student SET name=? WHERE id=?")){p.setString(1,"Carol");p.setInt(2,3);p.executeUpdate();} try(Statement s=c.createStatement();ResultSet rs=s.executeQuery("SELECT name FROM student ORDER BY id")){while(rs.next())System.out.println(rs.getString(1));} try(PreparedStatement p=c.prepareStatement("DELETE FROM student WHERE id=?")){p.setInt(1,3);p.executeUpdate();} c.commit(); } catch(SQLException e){c.rollback();throw e;}
 }
 }
}
