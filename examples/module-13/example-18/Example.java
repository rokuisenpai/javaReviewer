class Person { public String greet(){return "Welcome";} }
class Student extends Person {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().greet());
    }
}
