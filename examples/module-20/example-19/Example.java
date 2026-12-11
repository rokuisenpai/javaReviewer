import java.util.*;
enum Status { NEW(100), DONE(200); final int code; Status(int code){this.code=code;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(Status.DONE.ordinal());
    }
}
