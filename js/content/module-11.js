window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m11-l1": {
    "objectives": [
      "Explain Introduction to Access Modifiers",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "Access modifiers control visibility, not the value of a field. Java has four member access levels.",
    "why": "Control which parts of a student record other classes may use. Access modifiers control visibility, not the value of a field. Java has four member access levels.",
    "syntax": "public int score = 80;",
    "breakdown": [
      [
        "public int score = 80;",
        "Access modifiers control visibility, not the value of a field. Java has four member access levels."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 80;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "public int score = 80;",
        "Access modifiers control visibility, not the value of a field. Java has four member access levels."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new model.Record().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "Access modifiers control visibility, not the value of a field. Java has four member access levels.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which modifier allows access from unrelated packages?",
        "o": [
          "private",
          "default",
          "public"
        ],
        "a": 2,
        "why": "Access modifiers control visibility, not the value of a field. Java has four member access levels."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "0",
          "80",
          "Compilation error"
        ],
        "a": 1,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "95",
          "80",
          "Compilation error"
        ],
        "a": 0,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: Introduction to Access Modifiers",
      "answer": "public int score = 80;"
    },
    "recap": [
      "Access modifiers control visibility, not the value of a field. Java has four member access levels.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain Introduction to Access Modifiers",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l2": {
    "objectives": [
      "Explain public",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "A public member can be accessed wherever its declaring type is accessible.",
    "why": "Control which parts of a student record other classes may use. A public member can be accessed wherever its declaring type is accessible.",
    "syntax": "public int score = 80;",
    "breakdown": [
      [
        "public int score = 80;",
        "A public member can be accessed wherever its declaring type is accessible."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 80;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "public int score = 80;",
        "A public member can be accessed wherever its declaring type is accessible."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new model.Record().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "A public member can be accessed wherever its declaring type is accessible.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Does a public member make a package-private class public?",
        "o": [
          "Only for fields",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "A public member can be accessed wherever its declaring type is accessible."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "80",
          "Compilation error",
          "0"
        ],
        "a": 0,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "80",
          "Compilation error",
          "95"
        ],
        "a": 2,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: public",
      "answer": "public int score = 80;"
    },
    "recap": [
      "A public member can be accessed wherever its declaring type is accessible.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain public",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l3": {
    "objectives": [
      "Explain private",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field.",
    "why": "Control which parts of a student record other classes may use. A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field.",
    "syntax": "private int score = 80;",
    "breakdown": [
      [
        "private int score = 80;",
        "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 80; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "private int score = 80; public int read(){return score;}",
        "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new model.Record().read());",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which member is directly accessible only within its enclosing top-level class and nested types?",
        "o": [
          "private",
          "public",
          "protected"
        ],
        "a": 0,
        "why": "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "0",
          "80"
        ],
        "a": 2,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "95",
          "80"
        ],
        "a": 1,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: private",
      "answer": "private int score = 80;"
    },
    "recap": [
      "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain private",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l4": {
    "objectives": [
      "Explain protected",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions.",
    "why": "Control which parts of a student record other classes may use. Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions.",
    "syntax": "protected int score = 80;",
    "breakdown": [
      [
        "protected int score = 80;",
        "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app and subclass of Record."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 80;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "protected int score = 80;",
        "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example extends model.Record {",
        "Declares an accessible class and inherits Record."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new Example().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Can an unrelated class in another package directly access a protected field?",
        "o": [
          "Yes",
          "Always through new",
          "No"
        ],
        "a": 2,
        "why": "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "0",
          "80",
          "Compilation error"
        ],
        "a": 1,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "95",
          "80",
          "Compilation error"
        ],
        "a": 0,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: protected",
      "answer": "protected int score = 80;"
    },
    "recap": [
      "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain protected",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l5": {
    "objectives": [
      "Explain default/package-private",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "Omitting an access modifier gives a member package-private access. There is no default access keyword.",
    "why": "Control which parts of a student record other classes may use. Omitting an access modifier gives a member package-private access. There is no default access keyword.",
    "syntax": "int score = 80;",
    "breakdown": [
      [
        "int score = 80;",
        "Omitting an access modifier gives a member package-private access. There is no default access keyword."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in model."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    int score = 80;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "int score = 80;",
        "Omitting an access modifier gives a member package-private access. There is no default access keyword."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "model/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new Record().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    int score = 95;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "hints": [
        "Omitting an access modifier gives a member package-private access. There is no default access keyword.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    int score = 95;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "How do you declare package-private access?",
        "o": [
          "Use private",
          "Omit the modifier",
          "Use default"
        ],
        "a": 1,
        "why": "Omitting an access modifier gives a member package-private access. There is no default access keyword."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "80",
          "Compilation error",
          "0"
        ],
        "a": 0,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "80",
          "Compilation error",
          "95"
        ],
        "a": 2,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: default/package-private",
      "answer": "int score = 80;"
    },
    "recap": [
      "Omitting an access modifier gives a member package-private access. There is no default access keyword.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain default/package-private",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l6": {
    "objectives": [
      "Explain Access Within the Same Class",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "A class can read its own private fields, including fields on another instance of the same class.",
    "why": "Control which parts of a student record other classes may use. A class can read its own private fields, including fields on another instance of the same class.",
    "syntax": "private int score = 80;",
    "breakdown": [
      [
        "private int score = 80;",
        "A class can read its own private fields, including fields on another instance of the same class."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 80; public int readOther(Record other){return other.score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().readOther(new model.Record()));\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "private int score = 80; public int readOther(Record other){return other.score;}",
        "A class can read its own private fields, including fields on another instance of the same class."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new model.Record().readOther(new model.Record()));",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int readOther(Record other){return other.score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().readOther(new model.Record()));\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "A class can read its own private fields, including fields on another instance of the same class.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int readOther(Record other){return other.score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().readOther(new model.Record()));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Can a class read a private field on another instance of itself?",
        "o": [
          "Yes",
          "No",
          "Only if static"
        ],
        "a": 0,
        "why": "A class can read its own private fields, including fields on another instance of the same class."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "0",
          "80"
        ],
        "a": 2,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "95",
          "80"
        ],
        "a": 1,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: Access Within the Same Class",
      "answer": "private int score = 80;"
    },
    "recap": [
      "A class can read its own private fields, including fields on another instance of the same class.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain Access Within the Same Class",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l7": {
    "objectives": [
      "Explain Access Within the Same Package",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "Different classes in one package can access public, protected and package-private members, but not private members.",
    "why": "Control which parts of a student record other classes may use. Different classes in one package can access public, protected and package-private members, but not private members.",
    "syntax": "protected int score = 80;",
    "breakdown": [
      [
        "protected int score = 80;",
        "Different classes in one package can access public, protected and package-private members, but not private members."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in model."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 80;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "protected int score = 80;",
        "Different classes in one package can access public, protected and package-private members, but not private members."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "model/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new Record().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "hints": [
        "Different classes in one package can access public, protected and package-private members, but not private members.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which member is inaccessible to an unrelated class in the same package?",
        "o": [
          "protected",
          "package-private",
          "private"
        ],
        "a": 2,
        "why": "Different classes in one package can access public, protected and package-private members, but not private members."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "0",
          "80",
          "Compilation error"
        ],
        "a": 1,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "95",
          "80",
          "Compilation error"
        ],
        "a": 0,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: Access Within the Same Package",
      "answer": "protected int score = 80;"
    },
    "recap": [
      "Different classes in one package can access public, protected and package-private members, but not private members.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain Access Within the Same Package",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l8": {
    "objectives": [
      "Explain Access Across Packages",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks.",
    "why": "Control which parts of a student record other classes may use. Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks.",
    "syntax": "public int read() { return 80; }",
    "breakdown": [
      [
        "public int read() { return 80; }",
        "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 80; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "private int score = 80; public int read(){return score;}",
        "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example {",
        "Declares an accessible class."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new model.Record().read());",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int score = 95; public int read(){return score;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().read());\n    }\n}"
    },
    "quiz": [
      {
        "q": "Does import bypass private access?",
        "o": [
          "Only wildcard imports",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "80",
          "Compilation error",
          "0"
        ],
        "a": 0,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "80",
          "Compilation error",
          "95"
        ],
        "a": 2,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: Access Across Packages",
      "answer": "public int read() { return 80; }"
    },
    "recap": [
      "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain Access Across Packages",
      "I can predict allowed access",
      "I can compile the example."
    ]
  },
  "m11-l9": {
    "objectives": [
      "Explain Access Modifiers in Inheritance",
      "Predict whether access is allowed",
      "Compile a two-file Java example"
    ],
    "intro": "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference.",
    "why": "Control which parts of a student record other classes may use. A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference.",
    "syntax": "protected int score = 80;",
    "breakdown": [
      [
        "protected int score = 80;",
        "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference."
      ],
      [
        "Record",
        "Declaring class in model."
      ],
      [
        "Example",
        "Caller in app and subclass of Record."
      ]
    ],
    "example": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 80;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}",
    "output": "80",
    "lines": [
      [
        "model/Record.java",
        "Save under this path relative to the source root."
      ],
      [
        "package model;",
        "Declares the package."
      ],
      [
        "public class Record {",
        "Declares an accessible class."
      ],
      [
        "protected int score = 80;",
        "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "app/Example.java",
        "Save under this path relative to the source root."
      ],
      [
        "package app;",
        "Declares the package."
      ],
      [
        "public class Example extends model.Record {",
        "Declares an accessible class and inherits Record."
      ],
      [
        "public static void main(String[] args) {",
        "Program entry point."
      ],
      [
        "System.out.println(new Example().score);",
        "Reads the score using the permitted access path and prints it."
      ],
      [
        "}",
        "Ends the block."
      ],
      [
        "}",
        "Ends the block."
      ]
    ],
    "practical": {
      "text": "Change the score to 95 without changing access rules. Expected output: 95. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "code": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}"
    },
    "mistakes": [
      "Do not assume importing a class grants access to its hidden members.",
      "Top-level classes may be public or package-private, not private or protected."
    ],
    "guided": {
      "task": "Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hints": [
        "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference.",
        "Check the caller package and receiver type."
      ]
    },
    "independent": {
      "task": "Change the score to 95 and preserve the access level. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int score = 95;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().score);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Can a cross-package subclass read a protected field through an arbitrary superclass reference?",
        "o": [
          "No",
          "Yes",
          "Only if final"
        ],
        "a": 0,
        "why": "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference."
      },
      {
        "q": "What does the basic example print?",
        "o": [
          "Compilation error",
          "0",
          "80"
        ],
        "a": 2,
        "why": "The permitted access retrieves the initialized score."
      },
      {
        "q": "What does the practical example print?",
        "o": [
          "Compilation error",
          "95",
          "80"
        ],
        "a": 1,
        "why": "The field or return value is now 95; access rules are unchanged."
      }
    ],
    "drill": {
      "prompt": "Write this declaration from memory: Access Modifiers in Inheritance",
      "answer": "protected int score = 80;"
    },
    "recap": [
      "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference.",
      "Access is checked at compile time."
    ],
    "mastery": [
      "I can explain Access Modifiers in Inheritance",
      "I can predict allowed access",
      "I can compile the example."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[11] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Public product",
      "task": "Build the program and obtain output: 25. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int price=25;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().price);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Private balance getter",
      "task": "Build the program and obtain output: 100. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int balance=100; public int getBalance(){return balance;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().getBalance());\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Package score",
      "task": "Build the program and obtain output: 7. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    int points=7;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().points);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Protected same package",
      "task": "Build the program and obtain output: 20. Save each file separately. Run javac -d out model/Record.java model/Example.java then java -cp out model.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int age=20;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().age);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Private direct access (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: private access. Save each file separately. Run javac -d out model/Record.java app/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int pin=123;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().pin);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Package boundary (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: not public. Save each file separately. Run javac -d out model/Record.java app/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    int id=9;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().id);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Protected unrelated caller (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: protected access. Save each file separately. Run javac -d out model/Record.java app/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int count=3;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().count);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Inherited protected field",
      "task": "Build the program and obtain output: 3. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int count=3;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new Example().count);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Protected receiver restriction (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: protected access. Save each file separately. Run javac -d out model/Record.java app/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int count=3;\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    public static void main(String[] args) {\n        System.out.println(new model.Record().count);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Private same package (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: private access. Save each file separately. Run javac -d out model/Record.java model/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int id=9;\n}\n\n// File: model/Example.java\npackage model;\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Record().id);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Validated deposit",
      "task": "Build the program and obtain output: 15. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    private int balance=10; public void deposit(int n){if(n>0) balance+=n;} public int total(){return balance;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example {\n    public static void main(String[] args) {\n        model.Record r = new model.Record();\n        r.deposit(5);\n        r.deposit(-2);\n        System.out.println(r.total());\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Override with wider access",
      "task": "Build the program and obtain output: 8. Save each file separately. Run javac -d out model/Record.java app/Example.java then java -cp out app.Example (separate commands).",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    protected int value(){return 4;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    @Override public int value(){return 8;}\n    public static void main(String[] args) {\n        System.out.println(new Example().value());\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Override with narrower access (intentional error)",
      "task": "Predict and reproduce the intentional compilation error; do not run the invalid program. Expected diagnostic contains: weaker access. Save each file separately. Run javac -d out model/Record.java app/Example.java.",
      "hint": "Identify the declaring class, caller package, modifier and receiver type.",
      "solution": "// File: model/Record.java\npackage model;\npublic class Record {\n    public int value(){return 4;}\n}\n\n// File: app/Example.java\npackage app;\npublic class Example extends model.Record {\n    @Override protected int value(){return 8;}\n    public static void main(String[] args) {\n        System.out.println(new Example().value());\n    }\n}"
    }
  ],
  "quiz": [
    {
      "q": "Which modifier allows access from unrelated packages?",
      "o": [
        "private",
        "default",
        "public"
      ],
      "a": 2,
      "why": "Access modifiers control visibility, not the value of a field. Java has four member access levels."
    },
    {
      "q": "Does a public member make a package-private class public?",
      "o": [
        "Only for fields",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "A public member can be accessed wherever its declaring type is accessible."
    },
    {
      "q": "Which member is directly accessible only within its enclosing top-level class and nested types?",
      "o": [
        "private",
        "public",
        "protected"
      ],
      "a": 0,
      "why": "A private member is hidden from unrelated top-level classes, even in the same package. Expose an operation instead of the field."
    },
    {
      "q": "Can an unrelated class in another package directly access a protected field?",
      "o": [
        "Yes",
        "Always through new",
        "No"
      ],
      "a": 2,
      "why": "Protected members are accessible in the same package and in subclasses outside it, subject to receiver restrictions."
    },
    {
      "q": "How do you declare package-private access?",
      "o": [
        "Use private",
        "Omit the modifier",
        "Use default"
      ],
      "a": 1,
      "why": "Omitting an access modifier gives a member package-private access. There is no default access keyword."
    },
    {
      "q": "Can a class read a private field on another instance of itself?",
      "o": [
        "Yes",
        "No",
        "Only if static"
      ],
      "a": 0,
      "why": "A class can read its own private fields, including fields on another instance of the same class."
    },
    {
      "q": "Which member is inaccessible to an unrelated class in the same package?",
      "o": [
        "protected",
        "package-private",
        "private"
      ],
      "a": 2,
      "why": "Different classes in one package can access public, protected and package-private members, but not private members."
    },
    {
      "q": "Does import bypass private access?",
      "o": [
        "Only wildcard imports",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "Unrelated classes in different packages can access public members of accessible types. Importing a class does not bypass access checks."
    },
    {
      "q": "Can a cross-package subclass read a protected field through an arbitrary superclass reference?",
      "o": [
        "No",
        "Yes",
        "Only if final"
      ],
      "a": 0,
      "why": "A subclass in another package can access an inherited protected instance member through itself or a reference of its own subclass type, not an arbitrary superclass reference."
    },
    {
      "q": "Can an overriding method reduce visibility?",
      "o": [
        "No",
        "Yes",
        "Only with public"
      ],
      "a": 0,
      "why": "An overriding method cannot have more restrictive access than the overridden method."
    }
  ],
  "drills": [
    {
      "prompt": "Write this declaration from memory: public",
      "answer": "public int score = 80;"
    },
    {
      "prompt": "Write this declaration from memory: private",
      "answer": "private int score = 80;"
    },
    {
      "prompt": "Write this declaration from memory: protected",
      "answer": "protected int score = 80;"
    },
    {
      "prompt": "Write this declaration from memory: default/package-private",
      "answer": "int score = 80;"
    },
    {
      "prompt": "Write this declaration from memory: Access Modifiers in Inheritance",
      "answer": "protected int score = 80;"
    }
  ]
};
