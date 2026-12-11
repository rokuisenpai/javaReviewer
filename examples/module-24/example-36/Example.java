import java.sql.*;
public class Example {
 public static void main(String[] args) throws Exception {
 String url="jdbc:mysql://localhost:3306/academy_jdbc";
 String user=System.getenv("DB_USER"), password=System.getenv("DB_PASSWORD");
 if(user==null || password==null) throw new IllegalStateException("Set DB_USER and DB_PASSWORD");
 try(Connection c=DriverManager.getConnection(url,user,password)){
 try(PreparedStatement p=c.prepareStatement("SELECT COUNT(*) FROM student WHERE name=?")){p.setString(1,"x' OR 1=1 -- ");try(ResultSet rs=p.executeQuery()){rs.next();System.out.println(rs.getInt(1));}}
 }
 }
}
