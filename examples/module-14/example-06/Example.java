class Printer { void show(int n){System.out.println(n*2);} void show(String s){System.out.println(s);} }
public class Example {
    public static void main(String[] args) {
        new Printer().show("Java");
    }
}
