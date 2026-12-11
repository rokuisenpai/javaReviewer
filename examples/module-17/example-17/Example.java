class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException("Negative age"); } }
public class Example {
    public static void main(String[] args) {
        try { Age.check(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}
