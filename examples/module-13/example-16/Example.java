class Animal { String sound(){return "Animal";} }
class Dog extends Animal { @Override String sound(){return super.sound()+" Woof";} }
public class Example {
    public static void main(String[] args) {
        System.out.println(new Dog().sound());
    }
}
