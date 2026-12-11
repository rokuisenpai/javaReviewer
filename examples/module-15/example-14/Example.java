class Account {
private int cents = 500;
    public int getBalance() { return cents / 100; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Account().getBalance() + 2);
    }
}
