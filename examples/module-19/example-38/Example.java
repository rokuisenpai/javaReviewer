import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<String> list=new ArrayList<>(Arrays.asList("Ben","Ana")); list.sort(Comparator.naturalOrder()); System.out.println(list);
    }
}
