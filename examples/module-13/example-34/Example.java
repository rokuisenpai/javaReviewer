class A { public void run(){} }
class B extends A { @Override void run(){} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new B());
    }
}
