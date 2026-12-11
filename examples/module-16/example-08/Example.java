abstract class Base { void greet() { System.out.println("Hello"); } }
class Child extends Base { }
public class Example {
    public static void main(String[] args) {
        Child c = new Child(); c.greet(); c.greet();
    }
}
