class Animal { String kind="Animal"; }
class Cat extends Animal {}
class Dog extends Animal {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Cat().kind + "/" + new Dog().kind);
    }
}
