class Account {
private int cents = 250;
    public int wholeUnits() { return cents / 100; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); System.out.println(a.wholeUnits() * 3);
    }
}
