
public class Example {
    public static void main(String[] args) {
        java.util.ArrayList<Integer> a=new java.util.ArrayList<>(); for(String s:new String[]{"2","4","6"}) a.add(Integer.valueOf(s)); int sum=0; for(int n:a) sum+=n; System.out.println((double)sum/a.size());
    }
}
