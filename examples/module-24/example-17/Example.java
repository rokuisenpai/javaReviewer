import java.sql.*;
public class Example {
 public static void main(String[] args) throws Exception {
 String url="jdbc:mysql://localhost:3306/academy_jdbc";
 System.out.println(Statement.class.isAssignableFrom(PreparedStatement.class));
 }
}
