class Account {
private int balance;
    public void deposit(int n) { if (n > 0) balance += n; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); a.deposit(40); a.deposit(-5); System.out.println(a.getBalance());
    }
}
