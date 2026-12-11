final class Account {
private final int balance;
    public Account(int balance) { this.balance = balance; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(15); Account b = new Account(25); System.out.println(a.getBalance()); System.out.println(b.getBalance());
    }
}
