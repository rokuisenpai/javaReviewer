
public class Example {
    public static void main(String[] args) {
        try { Integer.parseInt("x"); } catch (NumberFormatException e) { System.out.println("Number"); } catch (IndexOutOfBoundsException e) { System.out.println("Index"); }
    }
}
