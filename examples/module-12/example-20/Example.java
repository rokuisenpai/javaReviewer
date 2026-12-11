class Student {
    int score = 3; { score += 3; } Student() { score *= 4; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
