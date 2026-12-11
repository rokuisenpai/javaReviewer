Intentional compilation failure. Diagnostic:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
Example.java:2: error: recursive constructor invocation
    Student(){this(1);} Student(int n){this();}
                                       ^
1 error
3 warnings

