class Animal { String eat(){return "Resting";} }
class Dog extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Dog().eat());
    }
}
