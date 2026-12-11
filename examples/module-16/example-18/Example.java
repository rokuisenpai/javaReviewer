interface Payment { void pay(); }
class Cash implements Payment { public void pay() { System.out.println("Cash accepted"); } }
class Card implements Payment { public void pay() { System.out.println("Card accepted"); } }
class Checkout { static void checkout(Payment p) { p.pay(); } }
public class Example {
    public static void main(String[] args) {
        Checkout.checkout(new Cash()); Checkout.checkout(new Card());
    }
}
