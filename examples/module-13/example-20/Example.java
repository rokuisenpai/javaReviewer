class Person { Person(){System.out.println("Parent");} }
class Student extends Person { int n=init(); int init(){System.out.println("Field");return 1;} Student(){super();System.out.println("Student");} }
public class Example {
    public static void main(String[] args) {
        new Student();
    }
}
