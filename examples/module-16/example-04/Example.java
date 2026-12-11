abstract class Shape { abstract int area(); }
class Square extends Shape { int side; Square(int s) { side=s; } int area() { return side*side; } }
public class Example {
    public static void main(String[] args) {
        Shape s = new Square(7); System.out.println(s.area());
    }
}
