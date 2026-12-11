class Account {
private int balance = 7;
    public int read() { return balance; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Account().read());
    }
}
