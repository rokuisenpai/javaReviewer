class Resource implements AutoCloseable { public void close() throws Exception { throw new Exception("Close"); } }
public class Example {
    public static void main(String[] args) {
        try (Resource r=new Resource()) { throw new Exception("Body"); } catch (Exception e) { System.out.println(e.getMessage()); System.out.println(e.getSuppressed()[0].getMessage()); }
    }
}
