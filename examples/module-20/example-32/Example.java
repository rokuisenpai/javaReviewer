import java.util.*;
enum Role { ADMIN, USER; boolean canEdit(){return this==ADMIN;} }
public class Example {
    public static void main(String[] args) {
        System.out.println(Role.ADMIN.canEdit()); System.out.println(Role.USER.canEdit());
    }
}
