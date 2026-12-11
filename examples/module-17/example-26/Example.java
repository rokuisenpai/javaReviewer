class FundsException extends Exception { FundsException(String m) { super(m); } }
class Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException("Insufficient funds"); } }
public class Example {
    public static void main(String[] args) {
        try { Account.withdraw(50); System.out.println("Success"); } catch (FundsException e) { System.out.println(e.getMessage()); }
    }
}
