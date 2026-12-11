class Person { String name="Ana"; }
class Student extends Person { int grade=90; }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().name + ":" + new Student().grade);
    }
}
