interface A { default String label(){return "A";} }
interface B { default String label(){return "B";} }
class Both implements A,B { public String label(){return A.super.label()+B.super.label();} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Both().label());
    }
}
