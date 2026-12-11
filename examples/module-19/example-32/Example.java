import java.util.*;

public class Example {
    public static void main(String[] args) {
        List<Integer> list=new ArrayList<>(Arrays.asList(1,2,3)); Iterator<Integer> it=list.iterator(); while(it.hasNext()) if(it.next()==2) it.remove(); System.out.println(list);
    }
}
