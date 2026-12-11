class A { int pay(){return 50;} }
class B extends A { @Override int pay(){return super.pay()+20;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new B().pay());
    }
}
