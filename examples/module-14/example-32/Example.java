class Shape { int area(){return 0;} } class Square extends Shape { @Override int area(){return 16;} } class Rectangle extends Shape { @Override int area(){return 20;} }
public class Example {
    public static void main(String[] args) {
        int total=0; for(Shape s:new Shape[]{new Square(),new Rectangle()}) total+=s.area(); System.out.println(total);
    }
}
