class A { String f(Object o){return "A";} } class B extends A { @Override String f(Object o){return "B Object";} String f(String s){return "B String";} }
public class Example {
    public static void main(String[] args) {
        A a=new B(); System.out.println(a.f("x")); System.out.println(((B)a).f("x"));
    }
}
