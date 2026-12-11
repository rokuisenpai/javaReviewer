import java.util.*;

public class Example {
    public static void main(String[] args) {
        Queue<Integer> q=new PriorityQueue<>(Collections.reverseOrder()); q.addAll(Arrays.asList(1,3,2)); System.out.println(q.peek());
    }
}
