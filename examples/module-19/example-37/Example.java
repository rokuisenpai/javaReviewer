import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<Integer> list=new ArrayList<>(Arrays.asList(2,3,1)); Collections.sort(list,Collections.reverseOrder()); System.out.println(list);
    }
}
