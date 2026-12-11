interface Payment { void pay(int amount); }
class Cash implements Payment { public void pay(int amount) { System.out.println("Cash: " + amount); } }
public class Example {
    public static void main(String[] args) {
        Payment p = new Cash(); p.pay(120);
    }
}
