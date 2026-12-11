import java.util.*;

public class Example {
    public static void main(String[] args) {
        Map<Integer,String> m=new TreeMap<>(); m.put(1,"Ana"); System.out.println(m.get(1)); m.put(1,"Ann"); System.out.println(m.get(1)); m.remove(1); System.out.println(m.size());
    }
}
