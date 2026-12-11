class A { void f(int n){} } class B extends A { @Override void f(double n){} }
public class Example {
    public static void main(String[] args) {
        new B();
    }
}
