
public class Example {
    public static void main(String[] args) {
        try { try { throw new IllegalArgumentException(); } finally { System.out.println("Inner cleanup"); } } catch (IllegalArgumentException e) { System.out.println("Outer catch"); }
    }
}
