import java.util.*;

public class Example {
    public static void main(String[] args) {
        Set<Integer> s=new LinkedHashSet<>(Arrays.asList(3,1,2)); s.remove(1); s.add(1); System.out.println(s);
    }
}
