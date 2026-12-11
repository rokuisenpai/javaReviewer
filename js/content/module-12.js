window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m12-l1": {
    "objectives": [
      "Explain Introduction to Constructors",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type.",
    "why": "Constructors establish the starting state of objects such as student records. A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type.",
    "syntax": "Student() { name = \"Ana\"; }",
    "breakdown": [
      [
        "Student() { name = \"Ana\"; }",
        "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    String name; Student() { name = \"Ana\"; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n",
    "output": "Ana",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "String name; Student() { name = \"Ana\"; }",
        "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().name);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce Mia. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    String name; Student() { name = \"Mia\"; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print Mia using the same constructor concept.",
      "solution": "class Student {\n    String name; Student() { name = \"Mia\"; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When is a constructor invoked?",
        "o": [
          "Only when called like a method",
          "When a field is read",
          "During object creation"
        ],
        "a": 2,
        "why": "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "Ana",
          "Compilation error"
        ],
        "a": 1,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Mia",
          "Ana",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Introduction to Constructors",
      "answer": "Student() { name = \"Ana\"; }"
    },
    "recap": [
      "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Introduction to Constructors",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l2": {
    "objectives": [
      "Explain Constructor Declaration",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional.",
    "why": "Constructors establish the starting state of objects such as student records. A constructor declaration uses the class name, parentheses and a body; access modifiers are optional.",
    "syntax": "public Student() { score = 80; }",
    "breakdown": [
      [
        "public Student() { score = 80; }",
        "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score; public Student() { score = 80; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "80",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score; public Student() { score = 80; }",
        "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 95. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score; public Student() { score = 95; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 95 using the same constructor concept.",
      "solution": "class Student {\n    int score; public Student() { score = 95; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which declaration is a constructor?",
        "o": [
          "public int Student() {}",
          "public Student() {}",
          "public void Student() {}"
        ],
        "a": 1,
        "why": "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "80",
          "Compilation error",
          "null"
        ],
        "a": 0,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "80",
          "Compilation error",
          "95"
        ],
        "a": 2,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Constructor Declaration",
      "answer": "public Student() { score = 80; }"
    },
    "recap": [
      "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Constructor Declaration",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l3": {
    "objectives": [
      "Explain Default Constructor",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run.",
    "why": "Constructors establish the starting state of objects such as student records. The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run.",
    "syntax": "class Student { int score; }",
    "breakdown": [
      [
        "class Student { int score; }",
        "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score;\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "0",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score;",
        "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 7. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score = 7;\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 7 using the same constructor concept.",
      "solution": "class Student {\n    int score = 7;\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When is a default constructor supplied?",
        "o": [
          "When no constructor is declared",
          "Whenever a no-argument call occurs",
          "Whenever a field is private"
        ],
        "a": 0,
        "why": "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "null",
          "0"
        ],
        "a": 2,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "7",
          "0"
        ],
        "a": 1,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Default Constructor",
      "answer": "class Student { int score; }"
    },
    "recap": [
      "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Default Constructor",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l4": {
    "objectives": [
      "Explain No-Argument Constructor",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor.",
    "why": "Constructors establish the starting state of objects such as student records. An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor.",
    "syntax": "Student() { score = 10; }",
    "breakdown": [
      [
        "Student() { score = 10; }",
        "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score; Student() { score = 10; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "10",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score; Student() { score = 10; }",
        "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 20. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score; Student() { score = 20; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 20 using the same constructor concept.",
      "solution": "class Student {\n    int score; Student() { score = 20; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Is an explicitly declared zero-parameter constructor compiler-generated?",
        "o": [
          "Yes",
          "Only if public",
          "No"
        ],
        "a": 2,
        "why": "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "10",
          "Compilation error"
        ],
        "a": 1,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "20",
          "10",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for No-Argument Constructor",
      "answer": "Student() { score = 10; }"
    },
    "recap": [
      "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain No-Argument Constructor",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l5": {
    "objectives": [
      "Explain Parameterized Constructor",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "Parameters receive values from the caller. Assign them to fields to preserve object state.",
    "why": "Constructors establish the starting state of objects such as student records. Parameters receive values from the caller. Assign them to fields to preserve object state.",
    "syntax": "Student(String name) { this.name = name; }",
    "breakdown": [
      [
        "Student(String name) { this.name = name; }",
        "Parameters receive values from the caller. Assign them to fields to preserve object state."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    String name; Student(String name) { this.name = name; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(\"Ana\").name);\n    }\n}\n",
    "output": "Ana",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "String name; Student(String name) { this.name = name; }",
        "Parameters receive values from the caller. Assign them to fields to preserve object state."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student(\"Ana\").name);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce Leo. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    String name; Student(String name) { this.name = name; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(\"Leo\").name);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "Parameters receive values from the caller. Assign them to fields to preserve object state.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print Leo using the same constructor concept.",
      "solution": "class Student {\n    String name; Student(String name) { this.name = name; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(\"Leo\").name);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does this.name refer to?",
        "o": [
          "A static variable",
          "The current object field",
          "The parameter"
        ],
        "a": 1,
        "why": "Parameters receive values from the caller. Assign them to fields to preserve object state."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Ana",
          "Compilation error",
          "null"
        ],
        "a": 0,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Ana",
          "Compilation error",
          "Leo"
        ],
        "a": 2,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Parameterized Constructor",
      "answer": "Student(String name) { this.name = name; }"
    },
    "recap": [
      "Parameters receive values from the caller. Assign them to fields to preserve object state.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Parameterized Constructor",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l6": {
    "objectives": [
      "Explain Constructor Overloading",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature.",
    "why": "Constructors establish the starting state of objects such as student records. Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature.",
    "syntax": "Student() {} Student(int score) { this.score = score; }",
    "breakdown": [
      [
        "Student() {} Student(int score) { this.score = score; }",
        "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score; Student() {} Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(42).score);\n    }\n}\n",
    "output": "42",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score; Student() {} Student(int score) { this.score = score; }",
        "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student(42).score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 65. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score; Student() {} Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(65).score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 65 using the same constructor concept.",
      "solution": "class Student {\n    int score; Student() {} Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(65).score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What distinguishes overloaded constructors?",
        "o": [
          "Parameter lists",
          "Return types",
          "Access modifiers alone"
        ],
        "a": 0,
        "why": "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "null",
          "42"
        ],
        "a": 2,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "65",
          "42"
        ],
        "a": 1,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Constructor Overloading",
      "answer": "Student() {} Student(int score) { this.score = score; }"
    },
    "recap": [
      "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Constructor Overloading",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l7": {
    "objectives": [
      "Explain this()",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8.",
    "why": "Constructors establish the starting state of objects such as student records. A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8.",
    "syntax": "Student() { this(50); }",
    "breakdown": [
      [
        "Student() { this(50); }",
        "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score; Student() { this(50); } Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "50",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score; Student() { this(50); } Student(int score) { this.score = score; }",
        "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 60. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score; Student() { this(60); } Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 60 using the same constructor concept.",
      "solution": "class Student {\n    int score; Student() { this(60); } Student(int score) { this.score = score; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Where must this(...) appear in Java 8?",
        "o": [
          "After field assignments",
          "Inside any method",
          "First statement of constructor"
        ],
        "a": 2,
        "why": "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "50",
          "Compilation error"
        ],
        "a": 1,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "60",
          "50",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for this()",
      "answer": "Student() { this(50); }"
    },
    "recap": [
      "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain this()",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l8": {
    "objectives": [
      "Explain Constructor Chaining",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself.",
    "why": "Constructors establish the starting state of objects such as student records. Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself.",
    "syntax": "Student() { this(5); } Student(int n) { this(n, 2); }",
    "breakdown": [
      [
        "Student() { this(5); } Student(int n) { this(n, 2); }",
        "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score; Student() { this(5); } Student(int n) { this(n, 2); } Student(int n, int bonus) { score = n + bonus; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "7",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score; Student() { this(5); } Student(int n) { this(n, 2); } Student(int n, int bonus) { score = n + bonus; }",
        "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 9. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score; Student() { this(7); } Student(int n) { this(n, 2); } Student(int n, int bonus) { score = n + bonus; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 9 using the same constructor concept.",
      "solution": "class Student {\n    int score; Student() { this(7); } Student(int n) { this(n, 2); } Student(int n, int bonus) { score = n + bonus; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can a constructor chain form a cycle?",
        "o": [
          "Only with private constructors",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "7",
          "Compilation error",
          "null"
        ],
        "a": 0,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "7",
          "Compilation error",
          "9"
        ],
        "a": 2,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Constructor Chaining",
      "answer": "Student() { this(5); } Student(int n) { this(n, 2); }"
    },
    "recap": [
      "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Constructor Chaining",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l9": {
    "objectives": [
      "Explain Constructor vs Method",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type.",
    "why": "Constructors establish the starting state of objects such as student records. A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type.",
    "syntax": "Student() {} void Student() {}",
    "breakdown": [
      [
        "Student() {} void Student() {}",
        "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score = 1; Student() {} void Student() { score = 3; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "1",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score = 1; Student() {} void Student() { score = 3; }",
        "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 2. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score = 2; Student() {} void Student() { score = 3; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 2 using the same constructor concept.",
      "solution": "class Student {\n    int score = 2; Student() {} void Student() { score = 3; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is void Student() in class Student?",
        "o": [
          "A method",
          "A constructor",
          "A default constructor"
        ],
        "a": 0,
        "why": "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "null",
          "1"
        ],
        "a": 2,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "2",
          "1"
        ],
        "a": 1,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Constructor vs Method",
      "answer": "Student() {} void Student() {}"
    },
    "recap": [
      "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Constructor vs Method",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  },
  "m12-l10": {
    "objectives": [
      "Explain Object Initialization",
      "Trace object initialization",
      "Write and test a constructor example"
    ],
    "intro": "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body.",
    "why": "Constructors establish the starting state of objects such as student records. Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body.",
    "syntax": "int score = 2; { score += 3; } Student() { score *= 4; }",
    "breakdown": [
      [
        "int score = 2; { score += 3; } Student() { score *= 4; }",
        "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body."
      ],
      [
        "new Student(...)",
        "Allocates and initializes a Student instance using the matching constructor."
      ],
      [
        "this",
        "Refers to the current object; this(...) delegates to another constructor."
      ]
    ],
    "example": "class Student {\n    int score = 2; { score += 3; } Student() { score *= 4; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n",
    "output": "20",
    "lines": [
      [
        "class Student {",
        "Declares the class that will be instantiated."
      ],
      [
        "int score = 2; { score += 3; } Student() { score *= 4; }",
        "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body."
      ],
      [
        "}",
        "Closes the current block."
      ],
      [
        "public class Example {",
        "Declares the entry-point class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts here."
      ],
      [
        "System.out.println(new Student().score);",
        "Creates an object, reads its field and prints the result."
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
      "text": "Modify the example to produce 24. Save as Example.java and run javac Example.java then java Example.",
      "code": "class Student {\n    int score = 3; { score += 3; } Student() { score *= 4; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "mistakes": [
      "Do not add a return type to a constructor.",
      "Do not assume a no-argument constructor exists after declaring a parameterized constructor.",
      "In Java 8, explicit this(...) or super(...) must be first."
    ],
    "guided": {
      "task": "Save as Example.java, compile and run. Predict the output before running.",
      "hints": [
        "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body.",
        "Trace field values before and after construction."
      ]
    },
    "independent": {
      "task": "Without copying, modify the example to print 24 using the same constructor concept.",
      "solution": "class Student {\n    int score = 3; { score += 3; } Student() { score *= 4; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When do instance initializers run relative to the constructor body?",
        "o": [
          "After the body",
          "Only on the first object",
          "Before the body after superclass construction"
        ],
        "a": 2,
        "why": "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "20",
          "Compilation error"
        ],
        "a": 1,
        "why": "The object is initialized before the field is printed."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "24",
          "20",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the changed initializer or argument through the constructor."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Object Initialization",
      "answer": "int score = 2; { score += 3; } Student() { score *= 4; }"
    },
    "recap": [
      "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body.",
      "Each new object has its own instance fields."
    ],
    "mastery": [
      "I can explain Object Initialization",
      "I can trace initialization",
      "I can write and compile the example."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[12] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Student name",
      "task": "Write a program that demonstrates student name and prints Jo. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    String name; Student(){name=\"Jo\";}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Product price",
      "task": "Write a program that demonstrates product price and prints 99. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Product {\n    int price; Product(int p){price=p;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Product(99).price);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Default field value",
      "task": "Write a program that demonstrates default field value and prints false. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    boolean active;\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().active);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "No-argument product",
      "task": "Write a program that demonstrates no-argument product and prints 5. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Product {\n    int stock; Product(){stock=5;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Product().stock);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Missing no-argument constructor (intentional error)",
      "task": "Predict the compilation error and reproduce it. Expected diagnostic contains: constructor Student. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    Student(int n){}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Overloaded product",
      "task": "Write a program that demonstrates overloaded product and prints 25. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Product {\n    int price; Product(){this(10);} Product(int p){price=p;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Product(25).price);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Shadowing correction",
      "task": "Write a program that demonstrates shadowing correction and prints 88. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    int score; Student(int score){this.score=score;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(88).score);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Late this call (intentional error)",
      "task": "Predict the compilation error and reproduce it. Expected diagnostic contains: call to this must be first. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    Student(){int x=1; this(2);} Student(int n){}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Duplicate signature (intentional error)",
      "task": "Predict the compilation error and reproduce it. Expected diagnostic contains: already defined. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    Student(int a){} Student(int b){}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(1));\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Method mistaken for constructor (intentional error)",
      "task": "Predict the compilation error and reproduce it. Expected diagnostic contains: constructor Student. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    void Student(int n){}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(1));\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Three-constructor chain",
      "task": "Write a program that demonstrates three-constructor chain and prints 12. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    int score; Student(){this(4);} Student(int n){this(n,3);} Student(int n,int m){score=n*m;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Recursive constructor chain (intentional error)",
      "task": "Predict the compilation error and reproduce it. Expected diagnostic contains: recursive constructor invocation. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    Student(){this(1);} Student(int n){this();}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Initialization order",
      "task": "Write a program that demonstrates initialization order and prints 18. Save as Example.java.",
      "hint": "Check the constructor name, parameter list, field assignments and delegation order.",
      "solution": "class Student {\n    int score=2; {score+=4;} Student(){score*=3;}\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().score);\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "When is a constructor invoked?",
      "o": [
        "Only when called like a method",
        "When a field is read",
        "During object creation"
      ],
      "a": 2,
      "why": "A constructor initializes a new object when new is evaluated. Its name matches the class and it has no return type."
    },
    {
      "q": "Which declaration is a constructor?",
      "o": [
        "public int Student() {}",
        "public Student() {}",
        "public void Student() {}"
      ],
      "a": 1,
      "why": "A constructor declaration uses the class name, parentheses and a body; access modifiers are optional."
    },
    {
      "q": "When is a default constructor supplied?",
      "o": [
        "When no constructor is declared",
        "Whenever a no-argument call occurs",
        "Whenever a field is private"
      ],
      "a": 0,
      "why": "The compiler supplies a default constructor only if the class declares no constructors. Instance fields receive default values before initializers run."
    },
    {
      "q": "Is an explicitly declared zero-parameter constructor compiler-generated?",
      "o": [
        "Yes",
        "Only if public",
        "No"
      ],
      "a": 2,
      "why": "An explicitly written constructor with zero parameters is a no-argument constructor, not a compiler-generated default constructor."
    },
    {
      "q": "What does this.name refer to?",
      "o": [
        "A static variable",
        "The current object field",
        "The parameter"
      ],
      "a": 1,
      "why": "Parameters receive values from the caller. Assign them to fields to preserve object state."
    },
    {
      "q": "What distinguishes overloaded constructors?",
      "o": [
        "Parameter lists",
        "Return types",
        "Access modifiers alone"
      ],
      "a": 0,
      "why": "Multiple constructors may coexist when their parameter lists differ. Java chooses the matching signature."
    },
    {
      "q": "Where must this(...) appear in Java 8?",
      "o": [
        "After field assignments",
        "Inside any method",
        "First statement of constructor"
      ],
      "a": 2,
      "why": "A this(...) call delegates to another constructor of the same class and must be the first statement in Java 8."
    },
    {
      "q": "Can a constructor chain form a cycle?",
      "o": [
        "Only with private constructors",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "Constructor chaining delegates initialization through this(...) or super(...). A chain must terminate and cannot recursively call itself."
    },
    {
      "q": "What is void Student() in class Student?",
      "o": [
        "A method",
        "A constructor",
        "A default constructor"
      ],
      "a": 0,
      "why": "A method has a return type, even void. A constructor has none. A method named like its class is still a method if it declares a return type."
    },
    {
      "q": "When do instance initializers run relative to the constructor body?",
      "o": [
        "After the body",
        "Only on the first object",
        "Before the body after superclass construction"
      ],
      "a": 2,
      "why": "Instance fields first receive default values, then explicit field initializers and instance initializer blocks run in textual order after superclass construction, before the constructor body."
    }
  ],
  "drills": [
    {
      "prompt": "Recall the syntax for Constructor Declaration",
      "answer": "public Student() { score = 80; }"
    },
    {
      "prompt": "Recall the syntax for No-Argument Constructor",
      "answer": "Student() { score = 10; }"
    },
    {
      "prompt": "Recall the syntax for Parameterized Constructor",
      "answer": "Student(String name) { this.name = name; }"
    },
    {
      "prompt": "Recall the syntax for Constructor Overloading",
      "answer": "Student() {} Student(int score) { this.score = score; }"
    },
    {
      "prompt": "Recall the syntax for this()",
      "answer": "Student() { this(50); }"
    }
  ]
};
