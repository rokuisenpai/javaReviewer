Intentional compilation failure. Diagnostic:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:2: error: call to this must be first statement in constructor
    Student(){int x=1; this(2);} Student(int n){}
                           ^
1 error
3 warnings

