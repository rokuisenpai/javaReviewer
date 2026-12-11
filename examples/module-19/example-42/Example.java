import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<String> list=new ArrayList<>(Arrays.asList("Bo","Al","C")); list.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())); System.out.println(list);
    }
}
