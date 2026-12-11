import java.util.*;
enum Order { NEW, SHIPPED }
public class Example {
    public static void main(String[] args) {
        Order o=Order.SHIPPED; System.out.println(o==Order.SHIPPED);
    }
}
