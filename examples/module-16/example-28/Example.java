abstract class Vehicle { final String name; Vehicle(String n){name=n;} }
class Bus extends Vehicle { Bus(){super("Bus");} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Bus().name);
    }
}
