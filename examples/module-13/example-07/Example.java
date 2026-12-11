class Employee { int salary=100; }
class Manager extends Employee {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Manager().salary);
    }
}
