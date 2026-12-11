import java.util.*;
class Student implements Comparable<Student> { int id; Student(int id){this.id=id;} public int compareTo(Student other){return Integer.compare(id,other.id);} public String toString(){return String.valueOf(id);} }
public class Example {
    public static void main(String[] args) {
        List<Student> list=new ArrayList<>(Arrays.asList(new Student(2),new Student(1))); Collections.sort(list); System.out.println(list);
    }
}
