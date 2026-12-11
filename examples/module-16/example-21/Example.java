interface Vehicle { void move(); }
class Bike implements Vehicle { public void move(){System.out.println("Pedal");} }
public class Example {
    public static void main(String[] args) {
        new Bike().move();
    }
}
