abstract class Shape { abstract int area(); }
class Rectangle extends Shape { int area(){return 3*5;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Rectangle().area());
    }
}
