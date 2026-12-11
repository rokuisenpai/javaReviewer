class Animal { String sound(){return "Animal";} }
class Dog extends Animal { @Override String sound(){return "Bark";} }
public class Example {
    public static void main(String[] args) {
        System.out.println(((Animal)new Dog()).sound());
    }
}
