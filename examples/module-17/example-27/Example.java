
public class Example {
    public static void main(String[] args) {
        try { int[] a={1}; System.out.println(a[3]); } catch (ArrayIndexOutOfBoundsException e) { System.out.println("Bad index"); }
    }
}
