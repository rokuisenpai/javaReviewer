import java.util.*;
enum Light { RED, GREEN, YELLOW }
public class Example {
    public static void main(String[] args) {
        Light light=Light.YELLOW; switch(light){case YELLOW: System.out.println("Wait"); break; default: System.out.println("Other");}
    }
}
