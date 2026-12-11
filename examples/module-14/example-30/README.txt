Compile: javac Example.java
Run: java Example (unless compilation is intentionally invalid)
Intentional compilation failure:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:1: error: method does not override or implement a method from a supertype
class A { void f(int n){} } class B extends A { @Override void f(double n){} }
                                                ^
1 error
3 warnings

