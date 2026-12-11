Compile: javac Example.java
Run: java Example (unless compilation is intentionally invalid)
Intentional compilation failure:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:6: error: cannot find symbol
        Animal a=new Dog(); a.fetch();
                             ^
  symbol:   method fetch()
  location: variable a of type Animal
1 error
3 warnings

