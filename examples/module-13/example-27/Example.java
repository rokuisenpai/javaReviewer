class Employee { int pay=500; }
class Manager extends Employee { int bonus=100; }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Manager().pay+new Manager().bonus);
    }
}
