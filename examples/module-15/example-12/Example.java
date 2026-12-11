class Account {
private int balance;
    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException("Negative"); this.balance = balance; }
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); a.setBalance(9); try { a.setBalance(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); } System.out.println(a.getBalance());
    }
}
