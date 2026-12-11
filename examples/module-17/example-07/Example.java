class Reader { static void read() throws java.io.IOException { throw new java.io.IOException("Missing"); } }
public class Example {
    public static void main(String[] args) {
        try { Reader.read(); } catch (java.io.IOException e) { System.out.println(e.getMessage()); }
    }
}
