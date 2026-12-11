
public class Example {
    public static void main(String[] args) {
        try { int[] a={2}; System.out.println(a[1]); } catch (ArrayIndexOutOfBoundsException e) { System.out.println("Bounds"); }
    }
}
