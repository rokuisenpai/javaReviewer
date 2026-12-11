class Animal { String eat(){return "Eating";} }
class Dog extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Dog().eat());
    }
}
