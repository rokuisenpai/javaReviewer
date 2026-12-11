
public class Example {
    public static void main(String[] args) {
        try { try { Integer.parseInt("x"); } catch (NumberFormatException e) { System.out.println("Inner catch"); } System.out.println("Continue"); } catch (RuntimeException e) { System.out.println("Outer catch"); }
    }
}
