class Animal { String sound(){return "?";} }
class Dog extends Animal { @Override String sound(){return "Bark";} }
class Cat extends Animal { @Override String sound(){return "Meow";} }
public class Example {
    public static void main(String[] args) {
        for (Animal a : new Animal[]{new Dog(),new Cat()}) System.out.println(a.sound());
    }
}
