
public class Example {
    public static void main(String[] args) {
        try { try { throw new IllegalStateException(); } finally { System.out.println("Close"); } } catch (IllegalStateException e) { System.out.println("Recover"); }
    }
}
