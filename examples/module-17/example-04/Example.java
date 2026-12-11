
public class Example {
    public static void main(String[] args) {
        try { Integer.parseInt("bad"); } catch (NumberFormatException e) { System.out.println("Invalid number"); }
    }
}
