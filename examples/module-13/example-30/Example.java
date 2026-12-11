class Person { String name; Person(String n){name=n;} }
class Student extends Person { Student(){super("Kim");} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().name);
    }
}
