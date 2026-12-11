class Student {
    int score; Student(){this(4);} Student(int n){this(n,3);} Student(int n,int m){score=n*m;}
}
public class Example {
    public static void main(String[] args) {
        System.out.println(new Student().score);
    }
}
