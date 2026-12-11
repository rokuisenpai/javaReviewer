
public class Example {
    public static void main(String[] args) {
        try { Integer.parseInt("no"); } catch (NumberFormatException e) { System.out.println("Retry"); }
    }
}
