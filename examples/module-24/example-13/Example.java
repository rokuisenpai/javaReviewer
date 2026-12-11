import java.sql.*;
public class Example {
 public static void main(String[] args) throws Exception {
 String url="jdbc:mysql://localhost:3306/academy_jdbc";
 try { DriverManager.getConnection("jdbc:invalid:demo"); } catch(SQLException e) { System.out.println("No suitable driver"); }
 }
}
