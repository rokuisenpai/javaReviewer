package app;
public class Example extends model.Record {
    @Override public int value(){return 8;}
    public static void main(String[] args) {
        System.out.println(new Example().value());
    }
}
