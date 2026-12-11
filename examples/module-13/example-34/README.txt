Intentional compilation failure. Diagnostic:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:2: error: run() in B cannot override run() in A
class B extends A { @Override void run(){} }
                                   ^
  attempting to assign weaker access privileges; was public
1 error
3 warnings

