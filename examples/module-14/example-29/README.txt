Compile: javac Example.java
Run: java Example (unless compilation is intentionally invalid)
Intentional runtime failure:
Exception in thread "main" java.lang.ClassCastException: class Cat cannot be cast to class Dog (Cat and Dog are in unnamed module of loader 'app')
	at Example.main(Example.java:6)

