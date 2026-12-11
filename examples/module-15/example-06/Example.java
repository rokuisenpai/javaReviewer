class Account {
private int balance = 7;
    public int read() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        Account a = new Account(); System.out.println(a.read() + 3);
    }
}
