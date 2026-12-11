import java.util.*;
enum Light { RED, GREEN, YELLOW }
public class Example {
    public static void main(String[] args) {
        switch(Light.GREEN){case GREEN: System.out.println("Go"); break; default: System.out.println("Stop");}
    }
}
