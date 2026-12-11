import java.util.*;
public class Example {
 static class Student { final int id; Student(int id){this.id=id;} }
 static class Enrollment { final Student student; Enrollment(Student student){this.student=student;} }
 public static void main(String[] args){ Student s=new Student(1); List<Enrollment> records=Arrays.asList(new Enrollment(s),new Enrollment(s)); System.out.println(records.size()); }
}
