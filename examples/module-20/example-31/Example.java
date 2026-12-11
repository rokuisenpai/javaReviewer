import java.util.*;
enum Order { NEW(10), SHIPPED(20); final int code; Order(int code){this.code=code;} }
public class Example {
    public static void main(String[] args) {
        for(Order o:Order.values()) System.out.println(o+":"+o.code);
    }
}
