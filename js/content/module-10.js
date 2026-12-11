window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m10-l1": {
    "objectives": [
      "Explain Introduction to Packages",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student.",
    "why": "Group student records together.",
    "syntax": "package school;",
    "breakdown": [
      [
        "package school;",
        "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: school/Student.java\npackage school;\npublic class Student {\n    public static String name(){return \"Ana\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.Student.name());\n    }\n}",
    "output": "Ana",
    "lines": [
      [
        "school/Student.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package school;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Student {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static String name(){return \"Ana\";}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(school.Student.name());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Group student records together. Expected output: Result: Ana. From the source root, run: javac -d out school/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: school/Student.java\npackage school;\npublic class Student {\n    public static String name(){return \"Ana\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (school.Student.name()));\n    }\n}"
    },
    "mistakes": [
      "Do not confuse a package with a class.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out school/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: Ana. Keep each file separate. From the source root, run: javac -d out school/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: school/Student.java\npackage school;\npublic class Student {\n    public static String name(){return \"Ana\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (school.Student.name()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does a package group?",
        "o": [
          "Only variables",
          "Only loops",
          "Related classes"
        ],
        "a": 2,
        "why": "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Ana",
          "Compilation error"
        ],
        "a": 1,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Result: Ana",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Introduction to Packages.",
      "answer": "package school;"
    },
    "recap": [
      "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student.",
      "Do not confuse a package with a class."
    ],
    "mastery": [
      "I can explain Introduction to Packages",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l2": {
    "objectives": [
      "Explain Why Packages Are Used",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages.",
    "why": "Distinguish a school record from a shop record.",
    "syntax": "package school;",
    "breakdown": [
      [
        "package school;",
        "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: school/Record.java\npackage school;\npublic class Record {\n    public static String label(){return \"School\";}\n}\n\n// File: shop/Record.java\npackage shop;\npublic class Record { public static String label(){return \"Shop\";} }\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.Record.label() + \" / \" + shop.Record.label());\n    }\n}",
    "output": "School / Shop",
    "lines": [
      [
        "school/Record.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package school;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Record {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static String label(){return \"School\";}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "shop/Record.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package shop;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Record { public static String label(){return \"Shop\";} }",
        "Declares a public class accessible from other packages."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(school.Record.label() + \" / \" + shop.Record.label());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Distinguish a school record from a shop record. Expected output: Result: School / Shop. From the source root, run: javac -d out school/Record.java shop/Record.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: school/Record.java\npackage school;\npublic class Record {\n    public static String label(){return \"School\";}\n}\n\n// File: shop/Record.java\npackage shop;\npublic class Record { public static String label(){return \"Shop\";} }\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (school.Record.label() + \" / \" + shop.Record.label()));\n    }\n}"
    },
    "mistakes": [
      "Do not import two classes with the same simple name.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out school/Record.java shop/Record.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: School / Shop. Keep each file separate. From the source root, run: javac -d out school/Record.java shop/Record.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: school/Record.java\npackage school;\npublic class Record {\n    public static String label(){return \"School\";}\n}\n\n// File: shop/Record.java\npackage shop;\npublic class Record { public static String label(){return \"Shop\";} }\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (school.Record.label() + \" / \" + shop.Record.label()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Can different packages contain classes with the same name?",
        "o": [
          "Only for interfaces",
          "Yes",
          "Never"
        ],
        "a": 1,
        "why": "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "School / Shop",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "Result: School / Shop"
        ],
        "a": 2,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Why Packages Are Used.",
      "answer": "package school;"
    },
    "recap": [
      "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages.",
      "Do not import two classes with the same simple name."
    ],
    "mastery": [
      "I can explain Why Packages Are Used",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l3": {
    "objectives": [
      "Explain Built-in Packages",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities.",
    "why": "Sort scores using the standard library.",
    "syntax": "import java.util.Arrays;",
    "breakdown": [
      [
        "import java.util.Arrays;",
        "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: app/Example.java\npackage app;\nimport java.util.Arrays;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(new int[]{3, 1}));\n    }\n}",
    "output": "[3, 1]",
    "lines": [
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "import java.util.Arrays;",
        "Makes the imported name available in this file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(Arrays.toString(new int[]{3, 1}));",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Sort scores using the standard library. Expected output: Result: [3, 1]. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: app/Example.java\npackage app;\nimport java.util.Arrays;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (Arrays.toString(new int[]{3, 1})));\n    }\n}"
    },
    "mistakes": [
      "Import java.util.Arrays, not java.lang.Arrays.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: [3, 1]. Keep each file separate. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: app/Example.java\npackage app;\nimport java.util.Arrays;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (Arrays.toString(new int[]{3, 1})));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which package contains Arrays?",
        "o": [
          "java.util",
          "java.lang",
          "java.io"
        ],
        "a": 0,
        "why": "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "[3, 1]"
        ],
        "a": 2,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "Result: [3, 1]",
          "Compilation error"
        ],
        "a": 1,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Built-in Packages.",
      "answer": "import java.util.Arrays;"
    },
    "recap": [
      "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities.",
      "Import java.util.Arrays, not java.lang.Arrays."
    ],
    "mastery": [
      "I can explain Built-in Packages",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l4": {
    "objectives": [
      "Explain User-Defined Packages",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package.",
    "why": "Create a reusable calculator utility.",
    "syntax": "package tools;",
    "breakdown": [
      [
        "package tools;",
        "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: tools/Calculator.java\npackage tools;\npublic class Calculator {\n    public static int add(int a,int b){return a+b;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(tools.Calculator.add(3, 4));\n    }\n}",
    "output": "7",
    "lines": [
      [
        "tools/Calculator.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package tools;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Calculator {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static int add(int a,int b){return a+b;}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(tools.Calculator.add(3, 4));",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Create a reusable calculator utility. Expected output: Result: 7. From the source root, run: javac -d out tools/Calculator.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: tools/Calculator.java\npackage tools;\npublic class Calculator {\n    public static int add(int a,int b){return a+b;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (tools.Calculator.add(3, 4)));\n    }\n}"
    },
    "mistakes": [
      "Use public for the class and method accessed from another package.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out tools/Calculator.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: 7. Keep each file separate. From the source root, run: javac -d out tools/Calculator.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: tools/Calculator.java\npackage tools;\npublic class Calculator {\n    public static int add(int a,int b){return a+b;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (tools.Calculator.add(3, 4)));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which keyword declares a custom package?",
        "o": [
          "import",
          "new",
          "package"
        ],
        "a": 2,
        "why": "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "7",
          "Compilation error"
        ],
        "a": 1,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Result: 7",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for User-Defined Packages.",
      "answer": "package tools;"
    },
    "recap": [
      "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package.",
      "Use public for the class and method accessed from another package."
    ],
    "mastery": [
      "I can explain User-Defined Packages",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l5": {
    "objectives": [
      "Explain Package Declaration",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration.",
    "why": "Put a model class in a named namespace.",
    "syntax": "package academy.model;",
    "breakdown": [
      [
        "package academy.model;",
        "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: academy/model/Student.java\npackage academy.model;\npublic class Student {\n    public static int id(){return 101;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(academy.model.Student.id());\n    }\n}",
    "output": "101",
    "lines": [
      [
        "academy/model/Student.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package academy.model;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Student {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static int id(){return 101;}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(academy.model.Student.id());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Put a model class in a named namespace. Expected output: Result: 101. From the source root, run: javac -d out academy/model/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: academy/model/Student.java\npackage academy.model;\npublic class Student {\n    public static int id(){return 101;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (academy.model.Student.id()));\n    }\n}"
    },
    "mistakes": [
      "Do not place package inside a class.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out academy/model/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: 101. Keep each file separate. From the source root, run: javac -d out academy/model/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: academy/model/Student.java\npackage academy.model;\npublic class Student {\n    public static int id(){return 101;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (academy.model.Student.id()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Where does a package declaration appear?",
        "o": [
          "After the class",
          "Before imports",
          "Inside main"
        ],
        "a": 1,
        "why": "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "101",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "Result: 101"
        ],
        "a": 2,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Package Declaration.",
      "answer": "package academy.model;"
    },
    "recap": [
      "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration.",
      "Do not place package inside a class."
    ],
    "mastery": [
      "I can explain Package Declaration",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l6": {
    "objectives": [
      "Explain Import Statements",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages.",
    "why": "Use a list without repeating java.util.",
    "syntax": "import java.util.ArrayList;",
    "breakdown": [
      [
        "import java.util.ArrayList;",
        "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: app/Example.java\npackage app;\nimport java.util.ArrayList;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new ArrayList<String>().size());\n    }\n}",
    "output": "0",
    "lines": [
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "import java.util.ArrayList;",
        "Makes the imported name available in this file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(new ArrayList<String>().size());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Use a list without repeating java.util. Expected output: Result: 0. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: app/Example.java\npackage app;\nimport java.util.ArrayList;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (new ArrayList<String>().size()));\n    }\n}"
    },
    "mistakes": [
      "An import does not copy code into your file.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: 0. Keep each file separate. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: app/Example.java\npackage app;\nimport java.util.ArrayList;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (new ArrayList<String>().size()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does import java.util.* include?",
        "o": [
          "Accessible types in java.util",
          "All subpackages",
          "Every Java package"
        ],
        "a": 0,
        "why": "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "0"
        ],
        "a": 2,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "Result: 0",
          "Compilation error"
        ],
        "a": 1,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Import Statements.",
      "answer": "import java.util.ArrayList;"
    },
    "recap": [
      "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages.",
      "An import does not copy code into your file."
    ],
    "mastery": [
      "I can explain Import Statements",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l7": {
    "objectives": [
      "Explain Importing Classes",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file.",
    "why": "Use a helper class from another package.",
    "syntax": "import tools.Message;",
    "breakdown": [
      [
        "import tools.Message;",
        "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: tools/Message.java\npackage tools;\npublic class Message {\n    public static String text(){return \"Welcome\";}\n}\n\n// File: app/Example.java\npackage app;\nimport tools.Message;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Message.text());\n    }\n}",
    "output": "Welcome",
    "lines": [
      [
        "tools/Message.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package tools;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Message {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static String text(){return \"Welcome\";}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "import tools.Message;",
        "Makes the imported name available in this file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(Message.text());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Use a helper class from another package. Expected output: Result: Welcome. From the source root, run: javac -d out tools/Message.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: tools/Message.java\npackage tools;\npublic class Message {\n    public static String text(){return \"Welcome\";}\n}\n\n// File: app/Example.java\npackage app;\nimport tools.Message;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (Message.text()));\n    }\n}"
    },
    "mistakes": [
      "Import the class name, not the source filename.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out tools/Message.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: Welcome. Keep each file separate. From the source root, run: javac -d out tools/Message.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: tools/Message.java\npackage tools;\npublic class Message {\n    public static String text(){return \"Welcome\";}\n}\n\n// File: app/Example.java\npackage app;\nimport tools.Message;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (Message.text()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which imports Message?",
        "o": [
          "import tools.Message.java;",
          "package tools.Message;",
          "import tools.Message;"
        ],
        "a": 2,
        "why": "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Welcome",
          "Compilation error"
        ],
        "a": 1,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Result: Welcome",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Importing Classes.",
      "answer": "import tools.Message;"
    },
    "recap": [
      "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file.",
      "Import the class name, not the source filename."
    ],
    "mastery": [
      "I can explain Importing Classes",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l8": {
    "objectives": [
      "Explain Static Imports",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods.",
    "why": "Use a math utility with a short expression.",
    "syntax": "import static java.lang.Math.max;",
    "breakdown": [
      [
        "import static java.lang.Math.max;",
        "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: app/Example.java\npackage app;\nimport static java.lang.Math.max;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(max(4, 9));\n    }\n}",
    "output": "9",
    "lines": [
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "import static java.lang.Math.max;",
        "Makes the imported name available in this file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(max(4, 9));",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Use a math utility with a short expression. Expected output: Result: 9. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: app/Example.java\npackage app;\nimport static java.lang.Math.max;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (max(4, 9)));\n    }\n}"
    },
    "mistakes": [
      "Use import static, not static import.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: 9. Keep each file separate. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: app/Example.java\npackage app;\nimport static java.lang.Math.max;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (max(4, 9)));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which member can be statically imported?",
        "o": [
          "A local variable",
          "Math.max",
          "An instance field of an object"
        ],
        "a": 1,
        "why": "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "9",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "Result: 9"
        ],
        "a": 2,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Static Imports.",
      "answer": "import static java.lang.Math.max;"
    },
    "recap": [
      "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods.",
      "Use import static, not static import."
    ],
    "mastery": [
      "I can explain Static Imports",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l9": {
    "objectives": [
      "Explain Organizing Java Files",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes.",
    "why": "Separate model classes from the entry point.",
    "syntax": "package academy.model;",
    "breakdown": [
      [
        "package academy.model;",
        "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: academy/model/Course.java\npackage academy.model;\npublic class Course {\n    public static String title(){return \"Java\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(academy.model.Course.title());\n    }\n}",
    "output": "Java",
    "lines": [
      [
        "academy/model/Course.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package academy.model;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Course {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static String title(){return \"Java\";}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(academy.model.Course.title());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Separate model classes from the entry point. Expected output: Result: Java. From the source root, run: javac -d out academy/model/Course.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: academy/model/Course.java\npackage academy.model;\npublic class Course {\n    public static String title(){return \"Java\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (academy.model.Course.title()));\n    }\n}"
    },
    "mistakes": [
      "Run a packaged class using its fully qualified name, not its file path.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out academy/model/Course.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: Java. Keep each file separate. From the source root, run: javac -d out academy/model/Course.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: academy/model/Course.java\npackage academy.model;\npublic class Course {\n    public static String title(){return \"Java\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (academy.model.Course.title()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does javac -d out specify?",
        "o": [
          "Class output directory",
          "Package name",
          "Main method"
        ],
        "a": 0,
        "why": "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "Java"
        ],
        "a": 2,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "Result: Java",
          "Compilation error"
        ],
        "a": 1,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Organizing Java Files.",
      "answer": "package academy.model;"
    },
    "recap": [
      "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes.",
      "Run a packaged class using its fully qualified name, not its file path."
    ],
    "mastery": [
      "I can explain Organizing Java Files",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  },
  "m10-l10": {
    "objectives": [
      "Explain Package Naming Conventions",
      "Organize source files by package",
      "Compile and run a packaged program"
    ],
    "intro": "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement.",
    "why": "Use a consistent example namespace.",
    "syntax": "package org.example.academy;",
    "breakdown": [
      [
        "package org.example.academy;",
        "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement."
      ],
      [
        "Source root",
        "The package folders are relative to this directory."
      ],
      [
        "Fully qualified name",
        "The package name plus the class name identifies a type."
      ]
    ],
    "example": "// File: org/example/academy/Lesson.java\npackage org.example.academy;\npublic class Lesson {\n    public static int number(){return 10;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(org.example.academy.Lesson.number());\n    }\n}",
    "output": "10",
    "lines": [
      [
        "org/example/academy/Lesson.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package org.example.academy;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Lesson {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static int number(){return 10;}",
        "Defines the public static operation used by the caller."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "app/Example.java",
        "Save this source file separately at this relative path."
      ],
      [
        "package app;",
        "Declares the namespace for this source file."
      ],
      [
        "public class Example {",
        "Declares a public class accessible from other packages."
      ],
      [
        "public static void main(String[] args) {",
        "Declares the application entry point."
      ],
      [
        "System.out.println(org.example.academy.Lesson.number());",
        "Evaluates and prints the expression."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "}",
        "Closes the current block."
      ]
    ],
    "practical": {
      "text": "Use a consistent example namespace. Expected output: Result: 10. From the source root, run: javac -d out org/example/academy/Lesson.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "code": "// File: org/example/academy/Lesson.java\npackage org.example.academy;\npublic class Lesson {\n    public static int number(){return 10;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (org.example.academy.Lesson.number()));\n    }\n}"
    },
    "mistakes": [
      "Avoid uppercase package names and hyphens.",
      "Save each File section as a separate .java file; do not paste the entire listing into one file."
    ],
    "guided": {
      "task": "From the source root, run: javac -d out org/example/academy/Lesson.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hints": [
        "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement.",
        "Create the out directory if needed."
      ]
    },
    "independent": {
      "task": "Modify the example to print Result: 10. Keep each file separate. From the source root, run: javac -d out org/example/academy/Lesson.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "solution": "// File: org/example/academy/Lesson.java\npackage org.example.academy;\npublic class Lesson {\n    public static int number(){return 10;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(\"Result: \" + (org.example.academy.Lesson.number()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which follows package naming conventions?",
        "o": [
          "Org.Example.Academy",
          "org.example-academy",
          "org.example.academy"
        ],
        "a": 2,
        "why": "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "10",
          "Compilation error"
        ],
        "a": 1,
        "why": "The main method prints the result of the expression."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Result: 10",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The expression adds a Result: prefix."
      }
    ],
    "drill": {
      "prompt": "Recall the declaration or import for Package Naming Conventions.",
      "answer": "package org.example.academy;"
    },
    "recap": [
      "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement.",
      "Avoid uppercase package names and hyphens."
    ],
    "mastery": [
      "I can explain Package Naming Conventions",
      "I can locate each source file",
      "I can compile and run the example."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[10] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "School greeting",
      "task": "Create a public greeting class in school. Expected output: Hello. From the source root, run: javac -d out school/Greeting.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: school/Greeting.java\npackage school;\npublic class Greeting {\n    public static String say(){return \"Hello\";}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.Greeting.say());\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Import a list",
      "task": "Use a fully qualified ArrayList name. Expected output: 0. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new java.util.ArrayList<Integer>().size());\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Calculator",
      "task": "Create a reusable addition utility. Expected output: 13. From the source root, run: javac -d out util/Calc.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: util/Calc.java\npackage util;\npublic class Calc {\n    public static int add(int a,int b){return a+b;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(util.Calc.add(8,5));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Nested package",
      "task": "Create a class in a nested package. Expected output: 42. From the source root, run: javac -d out school/model/Pupil.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: school/model/Pupil.java\npackage school.model;\npublic class Pupil {\n    public static int id(){return 42;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.model.Pupil.id());\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Static import",
      "task": "Statically import Math.min. Expected output: 3. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: app/Example.java\npackage app;\nimport static java.lang.Math.min;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(min(8,3));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Class import",
      "task": "Import shop.Price and calculate a total. Expected output: 24. From the source root, run: javac -d out shop/Price.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: shop/Price.java\npackage shop;\npublic class Price {\n    public static int total(int p,int q){return p*q;}\n}\n\n// File: app/Example.java\npackage app;\nimport shop.Price;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Price.total(6,4));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Array utility",
      "task": "Use a fully qualified standard library class. Expected output: [2, 4, 6]. From the source root, run: javac -d out app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(java.util.Arrays.toString(new int[]{2,4,6}));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Temperature",
      "task": "Create a conversion utility. Expected output: 20. From the source root, run: javac -d out tools/Convert.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: tools/Convert.java\npackage tools;\npublic class Convert {\n    public static int celsius(int f){return (f-32)*5/9;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(tools.Convert.celsius(68));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Model object",
      "task": "Instantiate a public model class from another package. Expected output: Mia. From the source root, run: javac -d out school/model/Student.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: school/model/Student.java\npackage school.model;\npublic class Student {\n    public String name=\"Mia\";\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new school.model.Student().name);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Domain convention",
      "task": "Use a reverse-domain example namespace. Expected output: 1. From the source root, run: javac -d out org/example/app/Version.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: org/example/app/Version.java\npackage org.example.app;\npublic class Version {\n    public static int number(){return 1;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(org.example.app.Version.number());\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Name collision",
      "task": "Use two classes named Record in different packages. Expected output: School / Shop. From the source root, run: javac -d out school/Record.java shop/Record.java app/Example.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: school/Record.java\npackage school;\npublic class Record {\n    public static String label(){return \"School\";}\n}\n\n// File: shop/Record.java\npackage shop;\npublic class Record { public static String label(){return \"Shop\";} }\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.Record.label()+\" / \"+shop.Record.label());\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Service and model",
      "task": "Create a service that accepts a model object. Expected output: Ana. From the source root, run: javac -d out school/model/Student.java app/Example.java school/service/Report.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: school/model/Student.java\npackage school.model;\npublic class Student {\n    public String name=\"Ana\";\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.service.Report.show(new school.model.Student()));\n    }\n}\n\n// File: school/service/Report.java\npackage school.service;\nimport school.model.Student;\npublic class Report { public static String show(Student s){return s.name;} }"
    },
    {
      "level": "Advanced",
      "title": "Layered calculator",
      "task": "Create a service that calls a utility in another package. Expected output: 25. From the source root, run: javac -d out tools/Calc.java app/Example.java school/service/Report.java ; then java -cp out app.Example (run as two separate commands).",
      "hint": "Use separate files matching package names; qualify or import public classes as needed.",
      "solution": "// File: tools/Calc.java\npackage tools;\npublic class Calc {\n    public static int square(int n){return n*n;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(school.service.Report.area(5));\n    }\n}\n\n// File: school/service/Report.java\npackage school.service;\nimport tools.Calc;\npublic class Report { public static int area(int n){return Calc.square(n);} }"
    }
  ],
  "quiz": [
    {
      "q": "What does a package group?",
      "o": [
        "Only variables",
        "Only loops",
        "Related classes"
      ],
      "a": 2,
      "why": "A package is a named namespace for related classes. A class named school.Student is distinct from another package\u2019s Student."
    },
    {
      "q": "Can different packages contain classes with the same name?",
      "o": [
        "Only for interfaces",
        "Yes",
        "Never"
      ],
      "a": 1,
      "why": "Packages prevent naming collisions and help organize code. Two classes with the same simple name can coexist in different packages."
    },
    {
      "q": "Which package contains Arrays?",
      "o": [
        "java.util",
        "java.lang",
        "java.io"
      ],
      "a": 0,
      "why": "Java provides standard packages such as java.util and java.lang. java.lang is imported implicitly. java.util.Arrays supplies array utilities."
    },
    {
      "q": "Which keyword declares a custom package?",
      "o": [
        "import",
        "new",
        "package"
      ],
      "a": 2,
      "why": "You can declare your own package and place source files in matching directories. Public classes and public methods can be used from another package."
    },
    {
      "q": "Where does a package declaration appear?",
      "o": [
        "After the class",
        "Before imports",
        "Inside main"
      ],
      "a": 1,
      "why": "The package declaration precedes imports and class declarations, apart from comments or package annotations. A source file has at most one package declaration."
    },
    {
      "q": "What does import java.util.* include?",
      "o": [
        "Accessible types in java.util",
        "All subpackages",
        "Every Java package"
      ],
      "a": 0,
      "why": "An import lets you use a simple class name instead of its fully qualified name. A wildcard imports accessible types in one package, not its subpackages."
    },
    {
      "q": "Which imports Message?",
      "o": [
        "import tools.Message.java;",
        "package tools.Message;",
        "import tools.Message;"
      ],
      "a": 2,
      "why": "Import a public class by its fully qualified name. The compiler resolves its simple name in the source file."
    },
    {
      "q": "Which member can be statically imported?",
      "o": [
        "A local variable",
        "Math.max",
        "An instance field of an object"
      ],
      "a": 1,
      "why": "Static imports allow accessible static members to be used without qualifying them with the class name. They do not import instance methods."
    },
    {
      "q": "What does javac -d out specify?",
      "o": [
        "Class output directory",
        "Package name",
        "Main method"
      ],
      "a": 0,
      "why": "Use a source root and folders matching package names. javac -d out creates the matching class-file hierarchy; java -cp out uses that root to locate classes."
    },
    {
      "q": "Which follows package naming conventions?",
      "o": [
        "Org.Example.Academy",
        "org.example-academy",
        "org.example.academy"
      ],
      "a": 2,
      "why": "Package names conventionally use lowercase identifiers. Organizations often reverse a domain they control, then append project names. This is a convention, not a compiler requirement."
    }
  ],
  "drills": [
    {
      "prompt": "Recall Introduction to Packages syntax.",
      "answer": "package school;"
    },
    {
      "prompt": "Recall Built-in Packages syntax.",
      "answer": "import java.util.Arrays;"
    },
    {
      "prompt": "Recall Package Declaration syntax.",
      "answer": "package academy.model;"
    },
    {
      "prompt": "Recall Importing Classes syntax.",
      "answer": "import tools.Message;"
    },
    {
      "prompt": "Recall Static Imports syntax.",
      "answer": "import static java.lang.Math.max;"
    }
  ]
};
