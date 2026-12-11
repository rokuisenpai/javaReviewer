class Animal { String sound(){return "Noise";} }
class Cat extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Cat().sound());
    }
}
