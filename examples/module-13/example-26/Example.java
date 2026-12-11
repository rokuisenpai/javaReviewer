class Person { String name="Jo"; }
class Student extends Person {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().name);
    }
}
