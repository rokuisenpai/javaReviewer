class Animal { int legs=4; }
class Dog extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Dog().legs);
    }
}
