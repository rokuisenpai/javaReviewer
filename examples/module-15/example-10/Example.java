class Account {
private int balance;
    public void setBalance(int balance) { this.balance = balance; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); a.setBalance(19); System.out.println(a.getBalance());
    }
}
