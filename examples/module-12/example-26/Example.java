class Product {
    int price; Product(){this(10);} Product(int p){price=p;}
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Product(25).price);
    }
}
