/* Module 9: Methods */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m9-l1": {
    "objectives": [
      "Explain Introduction to Methods",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared.",
    "why": "Reuse a greeting instead of repeating print statements.",
    "syntax": "static void greet() { System.out.println(\"Hello\"); }",
    "breakdown": [
      [
        "static void greet() { System.out.println(\"Hello\"); }",
        "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void greet() { System.out.println(\"Hello\"); }\n    public static void main(String[] args) {\n        greet();\n    }\n}",
    "output": "Hello",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void greet() { System.out.println(\"Hello\"); }",
        "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "greet();",
        "Executes this statement in main: greet();"
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Reuse a greeting instead of repeating print statements. Expected output: Hello / Hello",
      "code": "public class Example {\n    static void greet() { System.out.println(\"Hello\"); }\n    public static void main(String[] args) {\n        greet();\n        greet();\n    }\n}"
    },
    "mistakes": [
      "A declaration alone does not run a method.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared.",
        "Expected output: Hello"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: Hello / Hello. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void greet() { System.out.println(\"Hello\"); }\n    public static void main(String[] args) {\n        greet();\n        greet();\n    }\n}"
    },
    "quiz": [
      {
        "q": "When does a method body run?",
        "o": [
          "When named",
          "When the file is saved",
          "When called"
        ],
        "a": 2,
        "why": "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Hello",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Hello\nHello",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Introduction to Methods from memory.",
      "answer": "static void greet() { System.out.println(\"Hello\"); }"
    },
    "recap": [
      "A method is a named block of code that performs a task. Its body runs when it is called, not when it is declared.",
      "A declaration alone does not run a method."
    ],
    "mastery": [
      "I can explain Introduction to Methods",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l2": {
    "objectives": [
      "Explain Method Declaration",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method.",
    "why": "Define a reusable addition operation.",
    "syntax": "static int add(int a, int b) { return a + b; }",
    "breakdown": [
      [
        "static int add(int a, int b) { return a + b; }",
        "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) {\n        System.out.println(add(2, 3));\n    }\n}",
    "output": "5",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int add(int a, int b) { return a + b; }",
        "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(add(2, 3));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Define a reusable addition operation. Expected output: 20",
      "code": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) {\n        System.out.println(add(12, 8));\n    }\n}"
    },
    "mistakes": [
      "Do not declare a method inside main.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method.",
        "Expected output: 5"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 20. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) {\n        System.out.println(add(12, 8));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which part specifies the result type?",
        "o": [
          "a",
          "int before add",
          "static"
        ],
        "a": 1,
        "why": "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "5",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "20"
        ],
        "a": 2,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Declaration from memory.",
      "answer": "static int add(int a, int b) { return a + b; }"
    },
    "recap": [
      "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method.",
      "Do not declare a method inside main."
    ],
    "mastery": [
      "I can explain Method Declaration",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l3": {
    "objectives": [
      "Explain Method Naming",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit.",
    "why": "Make a price calculation readable.",
    "syntax": "static int calculateTotal(int price, int quantity) { return price * quantity; }",
    "breakdown": [
      [
        "static int calculateTotal(int price, int quantity) { return price * quantity; }",
        "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int calculateTotal(int price, int quantity) { return price * quantity; }\n    public static void main(String[] args) {\n        System.out.println(calculateTotal(5, 3));\n    }\n}",
    "output": "15",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int calculateTotal(int price, int quantity) { return price * quantity; }",
        "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(calculateTotal(5, 3));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Make a price calculation readable. Expected output: 80",
      "code": "public class Example {\n    static int calculateTotal(int price, int quantity) { return price * quantity; }\n    public static void main(String[] args) {\n        System.out.println(calculateTotal(20, 4));\n    }\n}"
    },
    "mistakes": [
      "calculateTotal and calculatetotal are different identifiers.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit.",
        "Expected output: 15"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 80. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int calculateTotal(int price, int quantity) { return price * quantity; }\n    public static void main(String[] args) {\n        System.out.println(calculateTotal(20, 4));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which name follows Java method conventions?",
        "o": [
          "calculateTotal",
          "calculate total",
          "2total"
        ],
        "a": 0,
        "why": "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "15"
        ],
        "a": 2,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "80",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Naming from memory.",
      "answer": "static int calculateTotal(int price, int quantity) { return price * quantity; }"
    },
    "recap": [
      "Method names are case-sensitive identifiers. Use lowerCamelCase and meaningful verbs; names cannot contain spaces or begin with a digit.",
      "calculateTotal and calculatetotal are different identifiers."
    ],
    "mastery": [
      "I can explain Method Naming",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l4": {
    "objectives": [
      "Explain Method Parameters",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas.",
    "why": "Customize a greeting for each student.",
    "syntax": "static void greet(String name, int age) { System.out.println(name + \": \" + age); }",
    "breakdown": [
      [
        "static void greet(String name, int age) { System.out.println(name + \": \" + age); }",
        "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void greet(String name, int age) { System.out.println(name + \": \" + age); }\n    public static void main(String[] args) {\n        greet(\"Ana\", 18);\n    }\n}",
    "output": "Ana: 18",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void greet(String name, int age) { System.out.println(name + \": \" + age); }",
        "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "greet(\"Ana\", 18);",
        "Executes this statement in main: greet(\"Ana\", 18);"
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Customize a greeting for each student. Expected output: Leo: 21",
      "code": "public class Example {\n    static void greet(String name, int age) { System.out.println(name + \": \" + age); }\n    public static void main(String[] args) {\n        greet(\"Leo\", 21);\n    }\n}"
    },
    "mistakes": [
      "Declare the type of each parameter separately.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas.",
        "Expected output: Ana: 18"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: Leo: 21. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void greet(String name, int age) { System.out.println(name + \": \" + age); }\n    public static void main(String[] args) {\n        greet(\"Leo\", 21);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which is a parameter declaration?",
        "o": [
          "\"Ana\"",
          "greet()",
          "String name"
        ],
        "a": 2,
        "why": "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Ana: 18",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Leo: 21",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Parameters from memory.",
      "answer": "static void greet(String name, int age) { System.out.println(name + \": \" + age); }"
    },
    "recap": [
      "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas.",
      "Declare the type of each parameter separately."
    ],
    "mastery": [
      "I can explain Method Parameters",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l5": {
    "objectives": [
      "Explain Method Arguments",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration.",
    "why": "Calculate a bill using variables or expressions.",
    "syntax": "static int subtract(int a, int b) { return a - b; }",
    "breakdown": [
      [
        "static int subtract(int a, int b) { return a - b; }",
        "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int subtract(int a, int b) { return a - b; }\n    public static void main(String[] args) {\n        System.out.println(subtract(9, 4));\n    }\n}",
    "output": "5",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int subtract(int a, int b) { return a - b; }",
        "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(subtract(9, 4));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Calculate a bill using variables or expressions. Expected output: 35",
      "code": "public class Example {\n    static int subtract(int a, int b) { return a - b; }\n    public static void main(String[] args) {\n        int bill = 50;\n        System.out.println(subtract(bill, 10 + 5));\n    }\n}"
    },
    "mistakes": [
      "Reversing arguments changes subtraction.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration.",
        "Expected output: 5"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 35. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int subtract(int a, int b) { return a - b; }\n    public static void main(String[] args) {\n        int bill = 50;\n        System.out.println(subtract(bill, 10 + 5));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which are arguments in subtract(9, 4)?",
        "o": [
          "int and static",
          "9 and 4",
          "a and b"
        ],
        "a": 1,
        "why": "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "5",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "35"
        ],
        "a": 2,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Arguments from memory.",
      "answer": "static int subtract(int a, int b) { return a - b; }"
    },
    "recap": [
      "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration.",
      "Reversing arguments changes subtraction."
    ],
    "mastery": [
      "I can explain Method Arguments",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l6": {
    "objectives": [
      "Explain Return Types",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path.",
    "why": "Calculate an average with decimal precision.",
    "syntax": "static double average(int a, int b) { return (a + b) / 2.0; }",
    "breakdown": [
      [
        "static double average(int a, int b) { return (a + b) / 2.0; }",
        "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static double average(int a, int b) { return (a + b) / 2.0; }\n    public static void main(String[] args) {\n        System.out.println(average(3, 4));\n    }\n}",
    "output": "3.5",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static double average(int a, int b) { return (a + b) / 2.0; }",
        "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(average(3, 4));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Calculate an average with decimal precision. Expected output: 85.5",
      "code": "public class Example {\n    static double average(int a, int b) { return (a + b) / 2.0; }\n    public static void main(String[] args) {\n        System.out.println(average(80, 91));\n    }\n}"
    },
    "mistakes": [
      "Dividing integers by 2 truncates before conversion to double.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path.",
        "Expected output: 3.5"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 85.5. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static double average(int a, int b) { return (a + b) / 2.0; }\n    public static void main(String[] args) {\n        System.out.println(average(80, 91));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which return type can represent 3.5?",
        "o": [
          "double",
          "void",
          "boolean"
        ],
        "a": 0,
        "why": "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "3.5"
        ],
        "a": 2,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "85.5",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Return Types from memory.",
      "answer": "static double average(int a, int b) { return (a + b) / 2.0; }"
    },
    "recap": [
      "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path.",
      "Dividing integers by 2 truncates before conversion to double."
    ],
    "mastery": [
      "I can explain Return Types",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l7": {
    "objectives": [
      "Explain void Methods",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "A void method performs an action without returning a value. It may use return; to exit early.",
    "why": "Display a status message only when valid.",
    "syntax": "static void show(int n) { if (n < 0) return; System.out.println(n); }",
    "breakdown": [
      [
        "static void show(int n) { if (n < 0) return; System.out.println(n); }",
        "A void method performs an action without returning a value. It may use return; to exit early."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void show(int n) { if (n < 0) return; System.out.println(n); }\n    public static void main(String[] args) {\n        show(-1);\n        show(7);\n    }\n}",
    "output": "7",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void show(int n) { if (n < 0) return; System.out.println(n); }",
        "A void method performs an action without returning a value. It may use return; to exit early."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "show(-1);",
        "Executes this statement in main: show(-1);"
      ],
      [
        "show(7);",
        "Executes this statement in main: show(7);"
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Display a status message only when valid. Expected output: 0 / 12",
      "code": "public class Example {\n    static void show(int n) { if (n < 0) return; System.out.println(n); }\n    public static void main(String[] args) {\n        show(0);\n        show(12);\n    }\n}"
    },
    "mistakes": [
      "Do not assign the result of a void method to a variable.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "A void method performs an action without returning a value. It may use return; to exit early.",
        "Expected output: 7"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 0 / 12. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void show(int n) { if (n < 0) return; System.out.println(n); }\n    public static void main(String[] args) {\n        show(0);\n        show(12);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What can a void method return?",
        "o": [
          "An int",
          "A String",
          "No value"
        ],
        "a": 2,
        "why": "A void method performs an action without returning a value. It may use return; to exit early."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "7",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "0\n12",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for void Methods from memory.",
      "answer": "static void show(int n) { if (n < 0) return; System.out.println(n); }"
    },
    "recap": [
      "A void method performs an action without returning a value. It may use return; to exit early.",
      "Do not assign the result of a void method to a variable."
    ],
    "mastery": [
      "I can explain void Methods",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l8": {
    "objectives": [
      "Explain Methods with Return Values",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing.",
    "why": "Use a computed area in another calculation.",
    "syntax": "static int area(int w, int h) { return w * h; }",
    "breakdown": [
      [
        "static int area(int w, int h) { return w * h; }",
        "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int area(int w, int h) { return w * h; }\n    public static void main(String[] args) {\n        int result = area(3, 4);\n        System.out.println(result);\n    }\n}",
    "output": "12",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int area(int w, int h) { return w * h; }",
        "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "int result = area(3, 4);",
        "Executes this statement in main: int result = area(3, 4);"
      ],
      [
        "System.out.println(result);",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Use a computed area in another calculation. Expected output: 36",
      "code": "public class Example {\n    static int area(int w, int h) { return w * h; }\n    public static void main(String[] args) {\n        System.out.println(area(5, 6) + area(2, 3));\n    }\n}"
    },
    "mistakes": [
      "Printing a value does not return it.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing.",
        "Expected output: 12"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 36. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int area(int w, int h) { return w * h; }\n    public static void main(String[] args) {\n        System.out.println(area(5, 6) + area(2, 3));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does return send back?",
        "o": [
          "A new method",
          "A value to the caller",
          "A console message only"
        ],
        "a": 1,
        "why": "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "12",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "36"
        ],
        "a": 2,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Methods with Return Values from memory.",
      "answer": "static int area(int w, int h) { return w * h; }"
    },
    "recap": [
      "A returned value goes back to the caller and can be stored, printed or used in another expression. Returning is not the same as printing.",
      "Printing a value does not return it."
    ],
    "mastery": [
      "I can explain Methods with Return Values",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l9": {
    "objectives": [
      "Explain Method Invocation",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion.",
    "why": "Combine operations in a predictable sequence.",
    "syntax": "static void first() { System.out.println(\"A\"); second(); }\nstatic void second() { System.out.println(\"B\"); }",
    "breakdown": [
      [
        "static void first() { System.out.println(\"A\"); second(); }\nstatic void second() { System.out.println(\"B\"); }",
        "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void first() { System.out.println(\"A\"); second(); }\n    static void second() { System.out.println(\"B\"); }\n    public static void main(String[] args) {\n        first();\n        System.out.println(\"C\");\n    }\n}",
    "output": "A\nB\nC",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void first() { System.out.println(\"A\"); second(); }",
        "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion."
      ],
      [
        "static void second() { System.out.println(\"B\"); }",
        "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "first();",
        "Executes this statement in main: first();"
      ],
      [
        "System.out.println(\"C\");",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Combine operations in a predictable sequence. Expected output: B / A / B",
      "code": "public class Example {\n    static void first() { System.out.println(\"A\"); second(); }\n    static void second() { System.out.println(\"B\"); }\n    public static void main(String[] args) {\n        second();\n        first();\n    }\n}"
    },
    "mistakes": [
      "Even a no-argument call requires parentheses.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion.",
        "Expected output: A / B / C"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: B / A / B. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void first() { System.out.println(\"A\"); second(); }\n    static void second() { System.out.println(\"B\"); }\n    public static void main(String[] args) {\n        second();\n        first();\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which invokes second?",
        "o": [
          "second();",
          "second",
          "static void second"
        ],
        "a": 0,
        "why": "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "A\nB\nC"
        ],
        "a": 2,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "B\nA\nB",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Invocation from memory.",
      "answer": "static void first() { System.out.println(\"A\"); second(); }\nstatic void second() { System.out.println(\"B\"); }"
    },
    "recap": [
      "Invocation means calling a method using its name and parentheses. Control enters the method and returns to the caller after completion.",
      "Even a no-argument call requires parentheses."
    ],
    "mastery": [
      "I can explain Method Invocation",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l10": {
    "objectives": [
      "Explain Method Overloading",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads.",
    "why": "Support addition with two or three operands.",
    "syntax": "static int add(int a, int b) { return a + b; }\nstatic int add(int a, int b, int c) { return a + b + c; }",
    "breakdown": [
      [
        "static int add(int a, int b) { return a + b; }\nstatic int add(int a, int b, int c) { return a + b + c; }",
        "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    static int add(int a, int b, int c) { return a + b + c; }\n    public static void main(String[] args) {\n        System.out.println(add(2, 3));\n        System.out.println(add(2, 3, 4));\n    }\n}",
    "output": "5\n9",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int add(int a, int b) { return a + b; }",
        "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads."
      ],
      [
        "static int add(int a, int b, int c) { return a + b + c; }",
        "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(add(2, 3));",
        "Evaluates the expression and prints its result."
      ],
      [
        "System.out.println(add(2, 3, 4));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Support addition with two or three operands. Expected output: 60",
      "code": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    static int add(int a, int b, int c) { return a + b + c; }\n    public static void main(String[] args) {\n        System.out.println(add(10, 20, 30));\n    }\n}"
    },
    "mistakes": [
      "Changing only the return type causes a duplicate method error.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads.",
        "Expected output: 5 / 9"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 60. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int add(int a, int b) { return a + b; }\n    static int add(int a, int b, int c) { return a + b + c; }\n    public static void main(String[] args) {\n        System.out.println(add(10, 20, 30));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What can distinguish overloads?",
        "o": [
          "Return type alone",
          "Different local variable names",
          "Different parameter counts"
        ],
        "a": 2,
        "why": "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "5\n9",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "60",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Overloading from memory.",
      "answer": "static int add(int a, int b) { return a + b; }\nstatic int add(int a, int b, int c) { return a + b + c; }"
    },
    "recap": [
      "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads.",
      "Changing only the return type causes a duplicate method error."
    ],
    "mastery": [
      "I can explain Method Overloading",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l11": {
    "objectives": [
      "Explain Static Methods",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object.",
    "why": "Provide a utility calculation without creating an object.",
    "syntax": "static int square(int n) { return n * n; }",
    "breakdown": [
      [
        "static int square(int n) { return n * n; }",
        "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int square(int n) { return n * n; }\n    public static void main(String[] args) {\n        System.out.println(Example.square(4));\n    }\n}",
    "output": "16",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int square(int n) { return n * n; }",
        "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(Example.square(4));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Provide a utility calculation without creating an object. Expected output: 81",
      "code": "public class Example {\n    static int square(int n) { return n * n; }\n    public static void main(String[] args) {\n        System.out.println(Example.square(9));\n    }\n}"
    },
    "mistakes": [
      "Do not use this in a static method.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object.",
        "Expected output: 16"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 81. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int square(int n) { return n * n; }\n    public static void main(String[] args) {\n        System.out.println(Example.square(9));\n    }\n}"
    },
    "quiz": [
      {
        "q": "How can a static method be called?",
        "o": [
          "this in static main",
          "Example.square(4)",
          "new square"
        ],
        "a": 1,
        "why": "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "16",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "81"
        ],
        "a": 2,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Static Methods from memory.",
      "answer": "static int square(int n) { return n * n; }"
    },
    "recap": [
      "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object.",
      "Do not use this in a static method."
    ],
    "mastery": [
      "I can explain Static Methods",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l12": {
    "objectives": [
      "Explain Instance Methods",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state.",
    "why": "Track individual counters.",
    "syntax": "int count;\nvoid increment() { count++; }",
    "breakdown": [
      [
        "int count;\nvoid increment() { count++; }",
        "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    int count;\n    void increment() { count++; }\n    public static void main(String[] args) {\n        Example a = new Example();\n        a.increment();\n        System.out.println(a.count);\n    }\n}",
    "output": "1",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "int count;",
        "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state."
      ],
      [
        "void increment() { count++; }",
        "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Example a = new Example();",
        "Executes this statement in main: Example a = new Example();"
      ],
      [
        "a.increment();",
        "Executes this statement in main: a.increment();"
      ],
      [
        "System.out.println(a.count);",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Track individual counters. Expected output: 2 1",
      "code": "public class Example {\n    int count;\n    void increment() { count++; }\n    public static void main(String[] args) {\n        Example a = new Example();\n        Example b = new Example();\n        a.increment();\n        a.increment();\n        b.increment();\n        System.out.println(a.count + \" \" + b.count);\n    }\n}"
    },
    "mistakes": [
      "Create an object before calling its instance method from main.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state.",
        "Expected output: 1"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 2 1. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    int count;\n    void increment() { count++; }\n    public static void main(String[] args) {\n        Example a = new Example();\n        Example b = new Example();\n        a.increment();\n        a.increment();\n        b.increment();\n        System.out.println(a.count + \" \" + b.count);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which call uses an instance?",
        "o": [
          "a.increment()",
          "Example.increment()",
          "increment from static main without an object"
        ],
        "a": 0,
        "why": "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "1"
        ],
        "a": 2,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "2 1",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Instance Methods from memory.",
      "answer": "int count;\nvoid increment() { count++; }"
    },
    "recap": [
      "An instance method runs on a particular object and can access its fields through this. Separate objects can have different state.",
      "Create an object before calling its instance method from main."
    ],
    "mastery": [
      "I can explain Instance Methods",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l13": {
    "objectives": [
      "Explain Passing Arguments",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable.",
    "why": "Understand why array updates can be visible to the caller.",
    "syntax": "static void change(int n, int[] a) { n = 99; a[0] = 99; }",
    "breakdown": [
      [
        "static void change(int n, int[] a) { n = 99; a[0] = 99; }",
        "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void change(int n, int[] a) { n = 99; a[0] = 99; }\n    public static void main(String[] args) {\n        int n = 5;\n        int[] a = {5};\n        change(n, a);\n        System.out.println(n + \" \" + a[0]);\n    }\n}",
    "output": "5 99",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void change(int n, int[] a) { n = 99; a[0] = 99; }",
        "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "int n = 5;",
        "Executes this statement in main: int n = 5;"
      ],
      [
        "int[] a = {5};",
        "Executes this statement in main: int[] a = {5};"
      ],
      [
        "change(n, a);",
        "Executes this statement in main: change(n, a);"
      ],
      [
        "System.out.println(n + \" \" + a[0]);",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Understand why array updates can be visible to the caller. Expected output: 10 99",
      "code": "public class Example {\n    static void change(int n, int[] a) { n = 99; a[0] = 99; }\n    public static void main(String[] args) {\n        int n = 10;\n        int[] a = {20};\n        change(n, a);\n        System.out.println(n + \" \" + a[0]);\n    }\n}"
    },
    "mistakes": [
      "Java does not pass variables by reference.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable.",
        "Expected output: 5 99"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 10 99. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void change(int n, int[] a) { n = 99; a[0] = 99; }\n    public static void main(String[] args) {\n        int n = 10;\n        int[] a = {20};\n        change(n, a);\n        System.out.println(n + \" \" + a[0]);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What is copied for an array argument?",
        "o": [
          "The entire array always",
          "The caller variable itself",
          "The reference value"
        ],
        "a": 2,
        "why": "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "5 99",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "10 99",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Passing Arguments from memory.",
      "answer": "static void change(int n, int[] a) { n = 99; a[0] = 99; }"
    },
    "recap": [
      "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable.",
      "Java does not pass variables by reference."
    ],
    "mastery": [
      "I can explain Passing Arguments",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l14": {
    "objectives": [
      "Explain Method Scope",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block.",
    "why": "Keep temporary calculations separate from class fields.",
    "syntax": "static int value = 10;\nstatic void show() { int value = 3; System.out.println(value); }",
    "breakdown": [
      [
        "static int value = 10;\nstatic void show() { int value = 3; System.out.println(value); }",
        "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int value = 10;\n    static void show() { int value = 3; System.out.println(value); }\n    public static void main(String[] args) {\n        show();\n        System.out.println(value);\n    }\n}",
    "output": "3\n10",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int value = 10;",
        "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block."
      ],
      [
        "static void show() { int value = 3; System.out.println(value); }",
        "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "show();",
        "Executes this statement in main: show();"
      ],
      [
        "System.out.println(value);",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Keep temporary calculations separate from class fields. Expected output: 3 / 20",
      "code": "public class Example {\n    static int value = 10;\n    static void show() { int value = 3; System.out.println(value); }\n    public static void main(String[] args) {\n        show();\n        Example.value = 20;\n        System.out.println(Example.value);\n    }\n}"
    },
    "mistakes": [
      "A local variable can shadow a field; qualify the field with the class name here.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block.",
        "Expected output: 3 / 10"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 3 / 20. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int value = 10;\n    static void show() { int value = 3; System.out.println(value); }\n    public static void main(String[] args) {\n        show();\n        Example.value = 20;\n        System.out.println(Example.value);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which value does show print?",
        "o": [
          "20",
          "3",
          "10"
        ],
        "a": 1,
        "why": "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "3\n10",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "No output",
          "3\n20"
        ],
        "a": 2,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Method Scope from memory.",
      "answer": "static int value = 10;\nstatic void show() { int value = 3; System.out.println(value); }"
    },
    "recap": [
      "Parameters and local variables are visible only within their declared scope. A local variable inside a block is not accessible outside that block.",
      "A local variable can shadow a field; qualify the field with the class name here."
    ],
    "mastery": [
      "I can explain Method Scope",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l15": {
    "objectives": [
      "Explain Recursion",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters.",
    "why": "Compute factorial for small nonnegative integers.",
    "syntax": "static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }",
    "breakdown": [
      [
        "static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }",
        "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }\n    public static void main(String[] args) {\n        System.out.println(factorial(4));\n    }\n}",
    "output": "24",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }",
        "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(factorial(4));",
        "Evaluates the expression and prints its result."
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Compute factorial for small nonnegative integers. Expected output: 120",
      "code": "public class Example {\n    static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}"
    },
    "mistakes": [
      "This example assumes nonnegative small inputs; missing base cases can cause StackOverflowError.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters.",
        "Expected output: 24"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: 120. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What stops recursion?",
        "o": [
          "Base case",
          "Method name",
          "static modifier"
        ],
        "a": 0,
        "why": "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "24"
        ],
        "a": 2,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "No output",
          "120",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Recursion from memory.",
      "answer": "static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }"
    },
    "recap": [
      "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters.",
      "This example assumes nonnegative small inputs; missing base cases can cause StackOverflowError."
    ],
    "mastery": [
      "I can explain Recursion",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  },
  "m9-l16": {
    "objectives": [
      "Explain Understanding the Call Stack",
      "Trace method calls and values",
      "Write a related Java program"
    ],
    "intro": "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return.",
    "why": "Trace nested calls and debug execution order.",
    "syntax": "static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\nstatic void inner() { System.out.println(\"inner\"); }",
    "breakdown": [
      [
        "static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\nstatic void inner() { System.out.println(\"inner\"); }",
        "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return."
      ],
      [
        "Parameter list",
        "Parentheses contain zero or more typed parameters in a declaration."
      ],
      [
        "Method body",
        "Braces contain the statements executed by a call."
      ]
    ],
    "example": "public class Example {\n    static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\n    static void inner() { System.out.println(\"inner\"); }\n    public static void main(String[] args) {\n        outer();\n    }\n}",
    "output": "enter outer\ninner\nexit outer",
    "lines": [
      [
        "public class Example {",
        "Declares the application class (save as Example.java)."
      ],
      [
        "static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }",
        "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return."
      ],
      [
        "static void inner() { System.out.println(\"inner\"); }",
        "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "outer();",
        "Executes this statement in main: outer();"
      ],
      [
        "}",
        "Ends the current block."
      ],
      [
        "}",
        "Ends the current block."
      ]
    ],
    "practical": {
      "text": "Trace nested calls and debug execution order. Expected output: enter outer / inner / exit outer / inner",
      "code": "public class Example {\n    static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\n    static void inner() { System.out.println(\"inner\"); }\n    public static void main(String[] args) {\n        outer();\n        inner();\n    }\n}"
    },
    "mistakes": [
      "A caller waits for a normal nested call to finish before continuing.",
      "Use exact capitalization and matching parentheses."
    ],
    "guided": {
      "task": "Trace the example on paper, then run it in IntelliJ. Explain the result before running.",
      "hints": [
        "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return.",
        "Expected output: enter outer / inner / exit outer"
      ]
    },
    "independent": {
      "task": "Write a program using the method above to produce this output: enter outer / inner / exit outer / inner. Change the inputs or call order from the basic example.",
      "solution": "public class Example {\n    static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\n    static void inner() { System.out.println(\"inner\"); }\n    public static void main(String[] args) {\n        outer();\n        inner();\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which frame returns first when outer calls inner?",
        "o": [
          "outer",
          "main",
          "inner"
        ],
        "a": 2,
        "why": "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "enter outer\ninner\nexit outer",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the method calls and returned values in order."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "enter outer\ninner\nexit outer\ninner",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the new arguments or invocation order."
      }
    ],
    "drill": {
      "prompt": "Reproduce the declaration or declarations for Understanding the Call Stack from memory.",
      "answer": "static void outer() { System.out.println(\"enter outer\"); inner(); System.out.println(\"exit outer\"); }\nstatic void inner() { System.out.println(\"inner\"); }"
    },
    "recap": [
      "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return.",
      "A caller waits for a normal nested call to finish before continuing."
    ],
    "mastery": [
      "I can explain Understanding the Call Stack",
      "I can predict the output",
      "I can write a related method without copying."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[9] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Addition",
      "task": "Add 7 and 8 using a method. Expected output: 15",
      "hint": "Use a return statement.",
      "solution": "public class Example {\n    static int add(int a,int b){return a+b;}\n    public static void main(String[] args) {\n        System.out.println(add(7,8));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Subtraction",
      "task": "Subtract 6 from 20. Expected output: 14",
      "hint": "Use subtraction in the method body.",
      "solution": "public class Example {\n    static int subtract(int a,int b){return a-b;}\n    public static void main(String[] args) {\n        System.out.println(subtract(20,6));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Greeting",
      "task": "Write a void greeting method. Expected output: Hi Mia",
      "hint": "Use void and a String parameter.",
      "solution": "public class Example {\n    static void greet(String name){System.out.println(\"Hi \"+name);}\n    public static void main(String[] args) {\n        greet(\"Mia\");\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Even checker",
      "task": "Return whether 8 is even. Expected output: true",
      "hint": "Use the remainder operator.",
      "solution": "public class Example {\n    static boolean even(int n){return n%2==0;}\n    public static void main(String[] args) {\n        System.out.println(even(8));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Maximum",
      "task": "Return the larger number. Expected output: 12",
      "hint": "Use Math.max.",
      "solution": "public class Example {\n    static int max(int a,int b){return Math.max(a,b);}\n    public static void main(String[] args) {\n        System.out.println(max(12,9));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Calculator",
      "task": "Combine addition and multiplication methods. Expected output: 20",
      "hint": "Pass one returned value into another method.",
      "solution": "public class Example {\n    static int add(int a,int b){return a+b;}\n    static int multiply(int a,int b){return a*b;}\n    public static void main(String[] args) {\n        System.out.println(multiply(add(2,3),4));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Overload area",
      "task": "Overload area for a square and rectangle. Expected output: 16 / 20",
      "hint": "Use different parameter counts.",
      "solution": "public class Example {\n    static int area(int s){return s*s;}\n    static int area(int w,int h){return w*h;}\n    public static void main(String[] args) {\n        System.out.println(area(4));\n        System.out.println(area(4,5));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Array sum",
      "task": "Return the sum of an array. Expected output: 12",
      "hint": "Accumulate values with a loop.",
      "solution": "public class Example {\n    static int sum(int[] a){int total=0; for(int n:a) total+=n; return total;}\n    public static void main(String[] args) {\n        System.out.println(sum(new int[]{2,4,6}));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Instance balance",
      "task": "Create a deposit method that rejects negative amounts. Expected output: 30",
      "hint": "Validate before updating the field.",
      "solution": "public class Example {\n    int balance;\n    void deposit(int n){if(n>0) balance+=n;}\n    public static void main(String[] args) {\n        Example a=new Example();\n        a.deposit(30);\n        a.deposit(-5);\n        System.out.println(a.balance);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Reference reassignment",
      "task": "Show that reassigning a parameter does not replace the caller array. Expected output: 7",
      "hint": "A reference value is copied.",
      "solution": "public class Example {\n    static void change(int[] a){a=new int[]{99};}\n    public static void main(String[] args) {\n        int[] a={7};\n        change(a);\n        System.out.println(a[0]);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Recursive sum",
      "task": "Recursively sum integers 1 through 5. Expected output: 15",
      "hint": "Use zero as the base case.",
      "solution": "public class Example {\n    static int sum(int n){if(n<=0)return 0; return n+sum(n-1);}\n    public static void main(String[] args) {\n        System.out.println(sum(5));\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Recursive palindrome",
      "task": "Recursively check two lowercase strings for palindrome. Expected output: true / false",
      "hint": "Compare outer characters then recurse on the middle.",
      "solution": "public class Example {\n    static boolean palindrome(String s){if(s.length()<=1)return true; return s.charAt(0)==s.charAt(s.length()-1)&&palindrome(s.substring(1,s.length()-1));}\n    public static void main(String[] args) {\n        System.out.println(palindrome(\"level\"));\n        System.out.println(palindrome(\"java\"));\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Recursive binary search",
      "task": "Search a sorted array recursively; return index or -1. Expected output: 3 / -1",
      "hint": "Halve the search range and stop when lo exceeds hi.",
      "solution": "public class Example {\n    static int search(int[] a,int target,int lo,int hi){if(lo>hi)return -1; int mid=lo+(hi-lo)/2; if(a[mid]==target)return mid; if(a[mid]<target)return search(a,target,mid+1,hi); return search(a,target,lo,mid-1);}\n    public static void main(String[] args) {\n        int[] a={2,4,6,8,10};\n        System.out.println(search(a,8,0,a.length-1));\n        System.out.println(search(a,3,0,a.length-1));\n    }\n}"
    }
  ],
  "quiz": [
    {
      "q": "Which part specifies the result type?",
      "o": [
        "a",
        "int before add",
        "static"
      ],
      "a": 1,
      "why": "A declaration includes modifiers, return type, name, parameter list and body. A method belongs inside a class, not inside another method."
    },
    {
      "q": "Which is a parameter declaration?",
      "o": [
        "\"Ana\"",
        "greet()",
        "String name"
      ],
      "a": 2,
      "why": "Parameters are typed variables declared in a method header. Each receives a value when the method is called. Multiple parameters are separated by commas."
    },
    {
      "q": "Which are arguments in subtract(9, 4)?",
      "o": [
        "int and static",
        "9 and 4",
        "a and b"
      ],
      "a": 1,
      "why": "Arguments are expressions supplied at the call site. Their number, order and types must match an applicable method declaration."
    },
    {
      "q": "Which return type can represent 3.5?",
      "o": [
        "double",
        "void",
        "boolean"
      ],
      "a": 0,
      "why": "The return type specifies what a method gives back. A non-void method must return a compatible value on every normally completing path."
    },
    {
      "q": "What can a void method return?",
      "o": [
        "An int",
        "A String",
        "No value"
      ],
      "a": 2,
      "why": "A void method performs an action without returning a value. It may use return; to exit early."
    },
    {
      "q": "What can distinguish overloads?",
      "o": [
        "Return type alone",
        "Different local variable names",
        "Different parameter counts"
      ],
      "a": 2,
      "why": "Overloading means using the same method name with different parameter lists. Java selects an applicable overload at compile time. Return type alone cannot distinguish overloads."
    },
    {
      "q": "How can a static method be called?",
      "o": [
        "this in static main",
        "Example.square(4)",
        "new square"
      ],
      "a": 1,
      "why": "A static method belongs to a class rather than a particular object. It can be called through the class name and cannot directly use instance fields without an object."
    },
    {
      "q": "What is copied for an array argument?",
      "o": [
        "The entire array always",
        "The caller variable itself",
        "The reference value"
      ],
      "a": 2,
      "why": "Java always passes arguments by value. For objects and arrays the copied value is a reference, so a method can mutate the referenced object but cannot replace the caller’s reference variable."
    },
    {
      "q": "What stops recursion?",
      "o": [
        "Base case",
        "Method name",
        "static modifier"
      ],
      "a": 0,
      "why": "Recursion occurs when a method calls itself. A base case stops the calls and a recursive step moves toward it. Each call has its own parameters."
    },
    {
      "q": "Which frame returns first when outer calls inner?",
      "o": [
        "outer",
        "main",
        "inner"
      ],
      "a": 2,
      "why": "The call stack tracks active method invocations. Each invocation has a frame with its local variables and return information. Frames are removed in last-in-first-out order as methods return."
    }
  ],
  "drills": [
    {
      "prompt": "Recall Method Declaration syntax.",
      "answer": "static int add(int a, int b) { return a + b; }"
    },
    {
      "prompt": "Recall Method Parameters syntax.",
      "answer": "static void greet(String name, int age) { System.out.println(name + \": \" + age); }"
    },
    {
      "prompt": "Recall void Methods syntax.",
      "answer": "static void show(int n) { if (n < 0) return; System.out.println(n); }"
    },
    {
      "prompt": "Recall Method Overloading syntax.",
      "answer": "static int add(int a, int b) { return a + b; }\nstatic int add(int a, int b, int c) { return a + b + c; }"
    },
    {
      "prompt": "Recall Recursion syntax.",
      "answer": "static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }"
    }
  ]
};
