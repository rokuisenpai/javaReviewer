import java.util.*;

public class Example {
    public static void main(String[] args) {
        Queue<Integer> q=new PriorityQueue<>(Arrays.asList(4,2,3)); while(!q.isEmpty()) System.out.println(q.poll());
    }
}
