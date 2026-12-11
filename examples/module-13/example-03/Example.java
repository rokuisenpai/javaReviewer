class Animal { String sound(){return "Sound";} }
class Cat extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Cat().sound());
    }
}
