class Shape { int area(){return 0;} }
class Square extends Shape { @Override int area(){return 9;} }
class Rectangle extends Shape { @Override int area(){return 12;} }
public class Example {
    public static void main(String[] args) {
        Shape[] shapes={new Square(),new Rectangle()}; int total=0; for(Shape s:shapes) total+=s.area(); System.out.println(total);
    }
}
