class Animal { String sound(){return "Animal";} }
class Dog extends Animal { @Override String sound(){return "Bark";} }
class Cat extends Animal { @Override String sound(){return "Meow";} }
public class Example {
    public static void main(String[] args) {
        Animal a=new Cat(); System.out.println(a instanceof Dog);
    }
}
