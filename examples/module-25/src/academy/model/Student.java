package academy.model;
public final class Student extends Person {
 private final int id; private final String course;
 public Student(int id,String name,String course){super(name); if(id<=0) throw new IllegalArgumentException("ID must be positive"); if(course==null || course.trim().isEmpty() || course.trim().length()>100) throw new IllegalArgumentException("Course must have 1-100 characters"); this.id=id;this.course=course.trim();}
 public int getId(){return id;} public String getCourse(){return course;}
 @Override public String toString(){return id+" | "+getName()+" | "+course;}
}
