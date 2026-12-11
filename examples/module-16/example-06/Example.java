abstract class Vehicle { abstract void start(); }
class Car extends Vehicle { @Override void start() { System.out.println("Engine on"); } }
public class Example {
    public static void main(String[] args) {
        Vehicle v = new Car(); v.start(); v.start();
    }
}
