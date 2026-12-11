class A { private int n=1; }
class B extends A { int get(){return n;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new B().get());
    }
}
