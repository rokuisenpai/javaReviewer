package academy.model;
public abstract class Person {
 private final String name;
 protected Person(String name) { if(name==null || name.trim().isEmpty() || name.trim().length()>100) throw new IllegalArgumentException("Name must have 1-100 characters"); this.name=name.trim(); }
 public String getName(){return name;}
}
