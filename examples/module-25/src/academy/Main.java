package academy;
import academy.dao.*;import academy.service.StudentService;import academy.model.Student;import java.util.Scanner;import java.sql.SQLException;
public final class Main {
 private static String ask(Scanner in,String prompt){System.out.println(prompt);return in.nextLine();}
 public static void main(String[] args){
 boolean memory=args.length>0 && args[0].equals("--memory");
 String user=System.getenv("DB_USER"),pass=System.getenv("DB_PASSWORD");
 if(!memory && (user==null||pass==null)){System.out.println("Set DB_USER and DB_PASSWORD or use --memory");return;}
 StudentService service=new StudentService(memory?new MemoryStudentDao():new JdbcStudentDao("jdbc:mysql://localhost:3306/academy_capstone",user,pass));
 try(Scanner in=new Scanner(System.in)){while(true){System.out.println("1 Add | 2 View | 3 Search | 4 Update | 5 Delete | 0 Exit");if(!in.hasNextLine())break;String choice=in.nextLine();if(choice.equals("0"))break;
 try{if(choice.equals("2")){for(Student s:service.all())System.out.println(s);continue;}if(!choice.matches("[1345]")){System.out.println("Invalid choice");continue;}int id=Integer.parseInt(ask(in,"ID:").trim());
 switch(choice){case "1":case "4":String name=ask(in,"Name:"),course=ask(in,"Course:");boolean ok=choice.equals("1")?service.add(id,name,course):service.update(id,name,course);System.out.println(ok?"Saved":"Duplicate or missing ID");break;case "3":Student s=service.find(id);System.out.println(s==null?"Not found":s);break;case "5":System.out.println(service.delete(id)?"Deleted":"Not found");break;}
 }catch(IllegalArgumentException e){System.out.println("Invalid input: "+e.getMessage());}catch(SQLException e){System.out.println("Database operation failed; SQLState: "+e.getSQLState());}catch(java.util.NoSuchElementException e){break;}}}
 System.out.println("Goodbye");}
}
