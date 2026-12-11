class Employee { int pay(){return 100;} } class Manager extends Employee { @Override int pay(){return 150;} }
public class Example {
    public static void main(String[] args) {
        int total=0; for(Employee e:new Employee[]{new Employee(),new Manager()}) total+=e.pay(); System.out.println(total);
    }
}
