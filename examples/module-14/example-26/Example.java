class Animal { String sound(){return "Animal";} }
class Dog extends Animal { @Override String sound(){return "Bark";} }
class Cat extends Animal { @Override String sound(){return "Meow";} }
public class Example {
    public static void main(String[] args) {
        Animal a=new Dog(); if(a instanceof Dog){ Dog d=(Dog)a; System.out.println(d.sound()); }
    }
}
