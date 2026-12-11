package app;
public class Example {
    public static void main(String[] args) {
        model.Record r = new model.Record();
        r.deposit(5);
        r.deposit(-2);
        System.out.println(r.total());
    }
}
