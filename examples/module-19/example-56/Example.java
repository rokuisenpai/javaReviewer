import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<Integer> a=new ArrayList<>(Arrays.asList(1,2,3,4)); Iterator<Integer> it=a.iterator(); while(it.hasNext()) if(it.next()%2==0) it.remove(); System.out.println(a);
    }
}
