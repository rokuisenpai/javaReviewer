class A { A(int n){} }
class B extends A {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new B());
    }
}
