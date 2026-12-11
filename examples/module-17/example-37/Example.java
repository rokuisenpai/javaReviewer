
public class Example {
    public static void main(String[] args) {
        try { Integer.parseInt("x"); } catch (Exception e) {} catch (NumberFormatException e) {}
    }
}
