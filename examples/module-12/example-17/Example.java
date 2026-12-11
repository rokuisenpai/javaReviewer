class Student {
    int score = 1; Student() {} void Student() { score = 3; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
