
public class Example {
    public static void main(String[] args) {
        try { int[] a={1}; System.out.println(a[2]); } catch (NumberFormatException | IndexOutOfBoundsException e) { System.out.println("Invalid input"); }
    }
}
