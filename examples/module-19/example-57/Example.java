import java.util.*;

public class Example {
    public static void main(String[] args) {
        Map<String,Integer> m=new TreeMap<>(); for(String n:Arrays.asList("Ben","Ana","Ben")) m.put(n,m.getOrDefault(n,0)+1); System.out.println(m);
    }
}
