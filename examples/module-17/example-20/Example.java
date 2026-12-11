class Loader { static void load(boolean fail) throws java.io.IOException { if(fail) throw new java.io.IOException("Unavailable"); } }
public class Example {
    public static void main(String[] args) {
        try { Loader.load(false); System.out.println("Loaded"); } catch (java.io.IOException e) { System.out.println("Failed"); }
    }
}
