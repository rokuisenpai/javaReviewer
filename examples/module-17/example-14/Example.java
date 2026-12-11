
public class Example {
    public static void main(String[] args) {
        try { throw new IllegalArgumentException("Bad score"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}
