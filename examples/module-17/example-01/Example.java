
public class Example {
    public static void main(String[] args) {
        int zero=0; try { System.out.println(10/zero); } catch (ArithmeticException e) { System.out.println("Cannot divide"); }
    }
}
