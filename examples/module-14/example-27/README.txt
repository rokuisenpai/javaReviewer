Compile: javac Example.java
Run: java Example (unless compilation is intentionally invalid)
Intentional compilation failure:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:1: error: method f() is already defined in class A
class A { int f(){return 1;} double f(){return 2;} }
                                    ^
1 error
3 warnings

