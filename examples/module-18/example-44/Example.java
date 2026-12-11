
public class Example {
    public static void main(String[] args) {
        for(String s:new String[]{"12","bad","-1"}) { try { int n=Integer.parseInt(s); System.out.println(n>=0 ? "Accepted" : "Rejected"); } catch(NumberFormatException e) { System.out.println("Invalid"); } }
    }
}
