Intentional compilation failure. Diagnostic:
warning: [options] source value 8 is obsolete and will be removed in a future release
warning: [options] target value 8 is obsolete and will be removed in a future release
warning: [options] To suppress warnings about obsolete options, use -Xlint:-options.
app/Example.java:3: error: value() in Example cannot override value() in Record
    @Override protected int value(){return 8;}
                            ^
  attempting to assign weaker access privileges; was public
1 error
3 warnings

