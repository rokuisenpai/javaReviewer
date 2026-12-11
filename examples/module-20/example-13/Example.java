import java.util.*;
enum Light { RED, GREEN, YELLOW }
public class Example {
    public static void main(String[] args) {
        Light light=Light.RED; switch(light){case RED: System.out.println("Stop"); break; default: System.out.println("Go");}
    }
}
