import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<String> list=new ArrayList<>(Arrays.asList("Ben","Al")); list.sort(Comparator.comparingInt(String::length)); System.out.println(list);
    }
}
