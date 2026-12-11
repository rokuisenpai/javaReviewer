interface Named { default String name(){return "Guest";} }
class User implements Named {}
public class Example {
    public static void main(String[] args) {
        System.out.println(new User().name());
    }
}
