import java.sql.*;
public class Example {
 public static void main(String[] args) throws Exception {
 String url="jdbc:mysql://localhost:3306/academy_jdbc";
 SQLException e=new SQLException("Demo","23000",1062); System.out.println(e.getSQLState());
 }
}
