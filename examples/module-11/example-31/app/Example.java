package app;
public class Example extends model.Record {
    @Override protected int value(){return 8;}
    public static void main(String[] args) {
        System.out.println(new Example().value());
    }
}
