interface Payment { void pay(); }
class Card implements Payment { public void pay() { System.out.println("Card"); } }
class Cash implements Payment { public void pay() { System.out.println("Cash"); } }
public class Example {
    public static void main(String[] args) {
        Payment p = new Card(); p.pay(); p = new Cash(); p.pay();
    }
}
