class Resource implements AutoCloseable { String name; Resource(String n){name=n;} public void close(){System.out.println("Close "+name);} }
public class Example {
    public static void main(String[] args) {
        try (Resource a=new Resource("A"); Resource b=new Resource("B")) { throw new IllegalStateException(); } catch (IllegalStateException e) { System.out.println("Handled"); }
    }
}
