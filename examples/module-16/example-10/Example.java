interface Printable { int LIMIT=5; void print(); }
class Report implements Printable { public void print() { System.out.println("Report"); } }
public class Example {
    public static void main(String[] args) {
        System.out.println(Printable.LIMIT); new Report().print();
    }
}
