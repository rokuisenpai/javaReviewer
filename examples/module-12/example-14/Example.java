class Student {
    int score; Student() { this(60); } Student(int score) { this.score = score; }
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
