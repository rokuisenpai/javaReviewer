package academy;
import academy.dao.*;import academy.service.*;
public class OfflineTest {
 static void check(boolean ok,String label){if(!ok)throw new AssertionError(label);System.out.println("PASS "+label);}
 public static void main(String[] args)throws Exception{StudentService s=new StudentService(new MemoryStudentDao());check(s.add(2,"Ben","SQL"),"add");check(s.add(1,"Ana","Java"),"second add");check(!s.add(1,"Other","Java"),"duplicate");check(s.all().get(0).getId()==1,"sorted list");check(s.find(2).getName().equals("Ben"),"search");check(s.update(2,"Benjamin","SQL"),"update");check(s.find(2).getName().equals("Benjamin"),"updated value");check(!s.update(3,"Missing","SQL"),"missing update");check(s.delete(2),"delete");check(s.find(2)==null,"missing search");check(!s.delete(2),"missing delete");try{s.add(0,"A","B");throw new AssertionError();}catch(IllegalArgumentException e){System.out.println("PASS invalid ID");}try{s.add(3," ","B");throw new AssertionError();}catch(IllegalArgumentException e){System.out.println("PASS blank name");}}
}
