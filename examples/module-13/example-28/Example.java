class A { int n=7; }
class B extends A {}
class C extends B {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new C().n);
    }
}
