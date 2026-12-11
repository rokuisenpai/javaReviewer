import java.util.*;

public class Example {
    public static void main(String[] args) {
        Map<String,Integer> m=new HashMap<>(); m.put("B",2); m.put("A",1); System.out.println(new TreeMap<>(m));
    }
}
