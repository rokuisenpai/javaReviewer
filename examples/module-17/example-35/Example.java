
public class Example {
    public static void main(String[] args) {
        try { int score=-1; if(score<0) throw new IllegalArgumentException("Score"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }
    }
}
