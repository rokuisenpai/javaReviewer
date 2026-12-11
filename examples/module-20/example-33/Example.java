import java.util.*;
enum Light { RED, GREEN, YELLOW; Light next(){switch(this){case RED:return GREEN; case GREEN:return YELLOW; default:return RED;}} }
public class Example {
    public static void main(String[] args) {
        Light l=Light.RED; for(int i=0;i<4;i++){System.out.println(l); l=l.next();}
    }
}
