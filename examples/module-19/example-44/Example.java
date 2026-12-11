import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<? extends Number> list=Arrays.asList(1,2); System.out.println(list.get(0).intValue());
    }
}
