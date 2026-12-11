class Account {
private int balance = 12;
    public int getBalance() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); System.out.println(a.getBalance() * 2);
    }
}
