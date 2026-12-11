import java.util.*;
enum Role { ADMIN(10), USER(20); private final int code; Role(int code){this.code=code;} public int getCode(){return code;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(Role.ADMIN.getCode());
    }
}
