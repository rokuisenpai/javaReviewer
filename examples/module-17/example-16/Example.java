
public class Example {
    public static void main(String[] args) {
        try { throw new IllegalStateException(); } catch (IllegalStateException e) { System.out.println("Handled"); } finally { System.out.println("Cleanup"); }
    }
}
