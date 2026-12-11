class Account {
private int balance;
    public void deposit(int amount) { if (amount <= 0 || amount > Integer.MAX_VALUE - balance) throw new IllegalArgumentException("Invalid deposit"); balance += amount; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); a.deposit(10); a.deposit(5); System.out.println(a.getBalance());
    }
}
