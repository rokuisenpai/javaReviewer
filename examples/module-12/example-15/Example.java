class Student {
    int score; Student() { this(5); } Student(int n) { this(n, 2); } Student(int n, int bonus) { score = n + bonus; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
