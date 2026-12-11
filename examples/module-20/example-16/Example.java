import java.util.*;
enum Status { NEW(1), DONE(2); final int code; Status(int code){this.code=code;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(Status.DONE.code);
    }
}
