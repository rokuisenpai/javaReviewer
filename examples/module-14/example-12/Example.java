class Animal { String sound(){return "Animal";} }
class Dog extends Animal { @Override String sound(){return "Bark";} }
class Cat extends Animal { @Override String sound(){return "Meow";} }
public class Example {
    public static void main(String[] args) {
        Animal[] animals={new Cat(),new Dog()}; for(Animal a:animals) System.out.println(a.sound());
    }
}
