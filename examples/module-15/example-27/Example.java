class Account {
private int balance;
    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException("Negative"); this.balance = balance; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
new Account().setBalance(-1);
    }
}
