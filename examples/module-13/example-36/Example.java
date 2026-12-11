class A { final void run(){} }
class B extends A { void run(){} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new B());
    }
}
