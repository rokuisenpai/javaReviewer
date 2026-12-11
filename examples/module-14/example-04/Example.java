class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Calc().add(2.5,3.0));
    }
}
