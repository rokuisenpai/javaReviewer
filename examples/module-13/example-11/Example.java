class Animal { String eat(){return "Food";} }
class Dog extends Animal {}
class Puppy extends Dog {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Puppy().eat());
    }
}
