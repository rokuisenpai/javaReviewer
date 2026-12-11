
public class Example {
    public static void main(String[] args) {
        try { throw new IllegalArgumentException("Bad age"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}
