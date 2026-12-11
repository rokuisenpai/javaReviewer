import java.util.*;

public class Example {
    public static void main(String[] args) {
        Queue<Integer> q=new PriorityQueue<>(Arrays.asList(3,1,2)); while(!q.isEmpty()) System.out.println(q.poll());
    }
}
