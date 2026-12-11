
public class Example {
    public static void main(String[] args) {
        try { Integer.parseInt("x"); } catch (RuntimeException | NumberFormatException e) {}
    }
}
