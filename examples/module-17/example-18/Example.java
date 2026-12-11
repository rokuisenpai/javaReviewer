class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException("Negative age"); } }
public class Example {
    public static void main(String[] args) {
        Age.check(18); System.out.println("Accepted");
    }
}
