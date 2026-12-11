interface Tool { default int size() { return 1; } static int version() { return 8; } }
abstract class Base { final String name; Base(String n) { name=n; } }
class Pen extends Base implements Tool { Pen() { super("Pen"); } }
public class Example {
    public static void main(String[] args) {
        System.out.println(Tool.version()); System.out.println(new Pen().size());
    }
}
