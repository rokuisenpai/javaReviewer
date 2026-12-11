import java.util.*;
enum Status { NEW, DONE }
public class Example {
    public static void main(String[] args) {
        System.out.println(Status.valueOf("NEW") == Status.NEW);
    }
}
