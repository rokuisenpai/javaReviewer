import java.util.*;
enum Role { ADMIN, USER }
public class Example {
    public static void main(String[] args) {
        for(Role r:Role.values()) System.out.println(r);
    }
}
