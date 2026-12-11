import java.util.*;

public class Example {
    public static void main(String[] args) {
        Map<String,Integer> m=new LinkedHashMap<>(); m.put("B",2); m.put("A",1); m.put("B",3); System.out.println(m);
    }
}
