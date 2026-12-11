interface Calc { static int twice(int n){return n*2;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(Calc.twice(6));
    }
}
