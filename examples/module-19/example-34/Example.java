import java.util.*;

public class Example {
    public static void main(String[] args) {
        Map<String,Integer> m=new TreeMap<>(); m.put("A",1); for(Map.Entry<String,Integer> e:m.entrySet()) System.out.println(e.getKey()+":"+e.getValue());
    }
}
