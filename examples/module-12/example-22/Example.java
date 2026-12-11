class Product {
    int price; Product(int p){price=p;}
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Product(99).price);
    }
}
