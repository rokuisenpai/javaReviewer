class Student {
    int score; Student() { this(50); } Student(int score) { this.score = score; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
