interface Pet { String name(); }
interface Trainable { int tricks(); }
class Animal {}
class Dog extends Animal implements Pet, Trainable { public String name(){return "Max";} public int tricks(){return 3;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Dog().name()+":"+new Dog().tricks());
    }
}
