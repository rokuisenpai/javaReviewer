final class Account {
private final int balance;
    public Account(int balance) { this.balance = balance; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Account(15).getBalance());
    }
}
