class Employee { int salary=200; }
class Manager extends Employee {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Manager().salary);
    }
}
