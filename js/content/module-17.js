window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m17-l1": {
    "objectives": [
      "Explain Introduction to Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "An exception is an object describing an abnormal event that interrupts normal execution.",
    "why": "A calculator can recover from invalid division instead of stopping.",
    "syntax": "try { risky(); } catch (Exception e) { recover(); }",
    "breakdown": [
      [
        "try { risky(); } catch (Exception e) { recover(); }",
        "An exception is an object describing an abnormal event that interrupts normal execution."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        int zero=0; try { System.out.println(10/zero); } catch (ArithmeticException e) { System.out.println(\"Cannot divide\"); }\n    }\n}\n",
    "output": "Cannot divide",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "int zero=0; try { System.out.println(10/zero); } catch (ArithmeticException e) { System.out.println(\"Cannot divide\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Try again",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        int zero=0; try { System.out.println(20/zero); } catch (ArithmeticException e) { System.out.println(\"Try again\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Integer division by zero throws; floating-point division behaves differently."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "An exception is an object describing an abnormal event that interrupts normal execution.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Try again",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        int zero=0; try { System.out.println(20/zero); } catch (ArithmeticException e) { System.out.println(\"Try again\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What interrupts normal execution?",
        "o": [
          "A comment",
          "None of these",
          "An exception"
        ],
        "a": 2,
        "why": "An exception is an object describing an abnormal event that interrupts normal execution."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Cannot divide",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Try again",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Exceptions from memory.",
      "answer": "try { risky(); } catch (Exception e) { recover(); }"
    },
    "recap": [
      "An exception is an object describing an abnormal event that interrupts normal execution.",
      "Integer division by zero throws; floating-point division behaves differently."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l2": {
    "objectives": [
      "Explain Errors vs Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions.",
    "why": "Handle expected failures rather than catching every Throwable.",
    "syntax": "catch (NumberFormatException e) { /* recover */ }",
    "breakdown": [
      [
        "catch (NumberFormatException e) { /* recover */ }",
        "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Error.class.getSuperclass().getSimpleName()); System.out.println(Exception.class.getSuperclass().getSimpleName());\n    }\n}\n",
    "output": "Throwable\nThrowable",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "System.out.println(Error.class.getSuperclass().getSimpleName()); System.out.println(Exception.class.getSuperclass().getSimpleName());",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Invalid number",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"bad\"); } catch (NumberFormatException e) { System.out.println(\"Invalid number\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Do not routinely catch Error or Throwable."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Invalid number",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"bad\"); } catch (NumberFormatException e) { System.out.println(\"Invalid number\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which usually represents a serious JVM problem?",
        "o": [
          "None of these",
          "Error",
          "NumberFormatException"
        ],
        "a": 1,
        "why": "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Throwable\nThrowable",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "Invalid number"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Errors vs Exceptions from memory.",
      "answer": "catch (NumberFormatException e) { /* recover */ }"
    },
    "recap": [
      "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions.",
      "Do not routinely catch Error or Throwable."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l3": {
    "objectives": [
      "Explain Exception Hierarchy",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch.",
    "why": "A catch for a superclass can handle its subclasses.",
    "syntax": "catch (RuntimeException e) { /* handle */ }",
    "breakdown": [
      [
        "catch (RuntimeException e) { /* handle */ }",
        "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(ArithmeticException.class.getSuperclass().getSimpleName());\n    }\n}\n",
    "output": "RuntimeException",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "System.out.println(ArithmeticException.class.getSuperclass().getSimpleName());",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Handled",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"x\"); } catch (RuntimeException e) { System.out.println(\"Handled\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Place specific catch types before broader types."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Handled",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"x\"); } catch (RuntimeException e) { System.out.println(\"Handled\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is the root of the hierarchy?",
        "o": [
          "Throwable",
          "Exception",
          "None of these"
        ],
        "a": 0,
        "why": "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "RuntimeException"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Handled",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Exception Hierarchy from memory.",
      "answer": "catch (RuntimeException e) { /* handle */ }"
    },
    "recap": [
      "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch.",
      "Place specific catch types before broader types."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l4": {
    "objectives": [
      "Explain Checked Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "Checked exceptions must be caught or declared with throws. IOException is a checked exception.",
    "why": "File and network operations can fail even when code is correct.",
    "syntax": "catch (java.io.IOException e) { /* handle */ }",
    "breakdown": [
      [
        "catch (java.io.IOException e) { /* handle */ }",
        "Checked exceptions must be caught or declared with throws. IOException is a checked exception."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "class Reader { static void read() throws java.io.IOException { throw new java.io.IOException(\"Missing\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Reader.read(); } catch (java.io.IOException e) { System.out.println(e.getMessage()); }\n    }\n}\n",
    "output": "Missing",
    "lines": [
      [
        "class Reader { static void read() throws java.io.IOException { throw new java.io.IOException(\"Missing\"); } }",
        "Declares a helper type used by the example."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Reader.read(); } catch (java.io.IOException e) { System.out.println(e.getMessage()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Use backup",
      "code": "class Reader { static void read() throws java.io.IOException { throw new java.io.IOException(\"Missing\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Reader.read(); } catch (java.io.IOException e) { System.out.println(\"Use backup\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Declaring throws does not handle the exception."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "Checked exceptions must be caught or declared with throws. IOException is a checked exception.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Use backup",
      "solution": "class Reader { static void read() throws java.io.IOException { throw new java.io.IOException(\"Missing\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Reader.read(); } catch (java.io.IOException e) { System.out.println(\"Use backup\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is checked?",
        "o": [
          "ArithmeticException",
          "None of these",
          "IOException"
        ],
        "a": 2,
        "why": "Checked exceptions must be caught or declared with throws. IOException is a checked exception."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Missing",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Use backup",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Checked Exceptions from memory.",
      "answer": "catch (java.io.IOException e) { /* handle */ }"
    },
    "recap": [
      "Checked exceptions must be caught or declared with throws. IOException is a checked exception.",
      "Declaring throws does not handle the exception."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l5": {
    "objectives": [
      "Explain Unchecked Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws.",
    "why": "Validate inputs to prevent predictable runtime failures.",
    "syntax": "Integer.parseInt(\"42\")",
    "breakdown": [
      [
        "Integer.parseInt(\"42\")",
        "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"abc\"); } catch (NumberFormatException e) { System.out.println(\"Invalid\"); }\n    }\n}\n",
    "output": "Invalid",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Integer.parseInt(\"abc\"); } catch (NumberFormatException e) { System.out.println(\"Invalid\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 42",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\"42\"));\n    }\n}\n"
    },
    "mistakes": [
      "Unchecked does not mean harmless."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 42",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\"42\"));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is unchecked?",
        "o": [
          "None of these",
          "NumberFormatException",
          "IOException"
        ],
        "a": 1,
        "why": "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Invalid",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "42"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Unchecked Exceptions from memory.",
      "answer": "Integer.parseInt(\"42\")"
    },
    "recap": [
      "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws.",
      "Unchecked does not mean harmless."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l6": {
    "objectives": [
      "Explain try",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone.",
    "why": "Keep the risky operation close to its recovery code.",
    "syntax": "try { /* risky code */ } catch (ArithmeticException e) { /* recovery */ }",
    "breakdown": [
      [
        "try { /* risky code */ } catch (ArithmeticException e) { /* recovery */ }",
        "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        int n=2; try { System.out.println(8/n); } catch (ArithmeticException e) { System.out.println(\"Invalid\"); }\n    }\n}\n",
    "output": "4",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "int n=2; try { System.out.println(8/n); } catch (ArithmeticException e) { System.out.println(\"Invalid\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Invalid",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        int n=0; try { System.out.println(8/n); } catch (ArithmeticException e) { System.out.println(\"Invalid\"); }\n    }\n}\n"
    },
    "mistakes": [
      "A try block does not prevent exceptions from occurring."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Invalid",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        int n=0; try { System.out.println(8/n); } catch (ArithmeticException e) { System.out.println(\"Invalid\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What belongs in try?",
        "o": [
          "Code that may throw",
          "Only comments",
          "None of these"
        ],
        "a": 0,
        "why": "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "4"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Invalid",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for try from memory.",
      "answer": "try { /* risky code */ } catch (ArithmeticException e) { /* recovery */ }"
    },
    "recap": [
      "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone.",
      "A try block does not prevent exceptions from occurring."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l7": {
    "objectives": [
      "Explain catch",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage().",
    "why": "Show useful feedback when a user enters invalid data.",
    "syntax": "catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }",
    "breakdown": [
      [
        "catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }",
        "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage()."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { throw new IllegalArgumentException(\"Bad age\"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}\n",
    "output": "Bad age",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { throw new IllegalArgumentException(\"Bad age\"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Bad score",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { throw new IllegalArgumentException(\"Bad score\"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    "mistakes": [
      "Avoid empty catch blocks that silently hide failures."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage().",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Bad score",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { throw new IllegalArgumentException(\"Bad score\"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When does catch run?",
        "o": [
          "Every time",
          "None of these",
          "When a matching exception is thrown"
        ],
        "a": 2,
        "why": "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage()."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Bad age",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Bad score",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for catch from memory.",
      "answer": "catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }"
    },
    "recap": [
      "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage().",
      "Avoid empty catch blocks that silently hide failures."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l8": {
    "objectives": [
      "Explain finally",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it.",
    "why": "Use finally for cleanup; prefer try-with-resources for closeable resources.",
    "syntax": "try { /* work */ } finally { /* cleanup */ }",
    "breakdown": [
      [
        "try { /* work */ } finally { /* cleanup */ }",
        "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { System.out.println(\"Work\"); } finally { System.out.println(\"Cleanup\"); }\n    }\n}\n",
    "output": "Work\nCleanup",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { System.out.println(\"Work\"); } finally { System.out.println(\"Cleanup\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Handled / Cleanup",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { throw new IllegalStateException(); } catch (IllegalStateException e) { System.out.println(\"Handled\"); } finally { System.out.println(\"Cleanup\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Avoid return in finally because it can mask exceptions or earlier returns."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Handled / Cleanup",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { throw new IllegalStateException(); } catch (IllegalStateException e) { System.out.println(\"Handled\"); } finally { System.out.println(\"Cleanup\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does finally normally run after successful try?",
        "o": [
          "None of these",
          "Yes",
          "No"
        ],
        "a": 1,
        "why": "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Work\nCleanup",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "Handled\nCleanup"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for finally from memory.",
      "answer": "try { /* work */ } finally { /* cleanup */ }"
    },
    "recap": [
      "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it.",
      "Avoid return in finally because it can mask exceptions or earlier returns."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l9": {
    "objectives": [
      "Explain throw",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "throw explicitly raises a Throwable object. Execution leaves the current normal path.",
    "why": "Reject invalid values before they corrupt object state.",
    "syntax": "throw new IllegalArgumentException(\"Invalid\");",
    "breakdown": [
      [
        "throw new IllegalArgumentException(\"Invalid\");",
        "throw explicitly raises a Throwable object. Execution leaves the current normal path."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException(\"Negative age\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Age.check(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}\n",
    "output": "Negative age",
    "lines": [
      [
        "class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException(\"Negative age\"); } }",
        "Declares a helper type used by the example."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Age.check(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Accepted",
      "code": "class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException(\"Negative age\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Age.check(18); System.out.println(\"Accepted\");\n    }\n}\n"
    },
    "mistakes": [
      "throw requires an object, not an exception class name alone."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "throw explicitly raises a Throwable object. Execution leaves the current normal path.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Accepted",
      "solution": "class Age { static void check(int n) { if(n<0) throw new IllegalArgumentException(\"Negative age\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Age.check(18); System.out.println(\"Accepted\");\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which keyword raises an exception object?",
        "o": [
          "throw",
          "throws",
          "None of these"
        ],
        "a": 0,
        "why": "throw explicitly raises a Throwable object. Execution leaves the current normal path."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Negative age"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Accepted",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for throw from memory.",
      "answer": "throw new IllegalArgumentException(\"Invalid\");"
    },
    "recap": [
      "throw explicitly raises a Throwable object. Execution leaves the current normal path.",
      "throw requires an object, not an exception class name alone."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l10": {
    "objectives": [
      "Explain throws",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A throws clause declares exceptions that may escape a method. It does not itself raise an exception.",
    "why": "Callers can decide how to recover from checked failures.",
    "syntax": "static void load() throws java.io.IOException { }",
    "breakdown": [
      [
        "static void load() throws java.io.IOException { }",
        "A throws clause declares exceptions that may escape a method. It does not itself raise an exception."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "class Loader { static void load(boolean fail) throws java.io.IOException { if(fail) throw new java.io.IOException(\"Unavailable\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Loader.load(true); } catch (java.io.IOException e) { System.out.println(e.getMessage()); }\n    }\n}\n",
    "output": "Unavailable",
    "lines": [
      [
        "class Loader { static void load(boolean fail) throws java.io.IOException { if(fail) throw new java.io.IOException(\"Unavailable\"); } }",
        "Declares a helper type used by the example."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Loader.load(true); } catch (java.io.IOException e) { System.out.println(e.getMessage()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Loaded",
      "code": "class Loader { static void load(boolean fail) throws java.io.IOException { if(fail) throw new java.io.IOException(\"Unavailable\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Loader.load(false); System.out.println(\"Loaded\"); } catch (java.io.IOException e) { System.out.println(\"Failed\"); }\n    }\n}\n"
    },
    "mistakes": [
      "A checked exception must be caught or declared by the caller too."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A throws clause declares exceptions that may escape a method. It does not itself raise an exception.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Loaded",
      "solution": "class Loader { static void load(boolean fail) throws java.io.IOException { if(fail) throw new java.io.IOException(\"Unavailable\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Loader.load(false); System.out.println(\"Loaded\"); } catch (java.io.IOException e) { System.out.println(\"Failed\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Where does throws appear?",
        "o": [
          "Inside a catch parameter only",
          "None of these",
          "Method declaration"
        ],
        "a": 2,
        "why": "A throws clause declares exceptions that may escape a method. It does not itself raise an exception."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Unavailable",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Loaded",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for throws from memory.",
      "answer": "static void load() throws java.io.IOException { }"
    },
    "recap": [
      "A throws clause declares exceptions that may escape a method. It does not itself raise an exception.",
      "A checked exception must be caught or declared by the caller too."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l11": {
    "objectives": [
      "Explain Multiple Catch Blocks",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types.",
    "why": "Give different feedback for invalid numbers and missing array entries.",
    "syntax": "catch (NumberFormatException e) { } catch (IndexOutOfBoundsException e) { }",
    "breakdown": [
      [
        "catch (NumberFormatException e) { } catch (IndexOutOfBoundsException e) { }",
        "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"x\"); } catch (NumberFormatException e) { System.out.println(\"Number\"); } catch (IndexOutOfBoundsException e) { System.out.println(\"Index\"); }\n    }\n}\n",
    "output": "Number",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Integer.parseInt(\"x\"); } catch (NumberFormatException e) { System.out.println(\"Number\"); } catch (IndexOutOfBoundsException e) { System.out.println(\"Index\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Invalid input",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { int[] a={1}; System.out.println(a[2]); } catch (NumberFormatException | IndexOutOfBoundsException e) { System.out.println(\"Invalid input\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Multi-catch alternatives cannot be related by subclassing."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Invalid input",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { int[] a={1}; System.out.println(a[2]); } catch (NumberFormatException | IndexOutOfBoundsException e) { System.out.println(\"Invalid input\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which symbol separates multi-catch types?",
        "o": [
          "None of these",
          "|",
          "&&"
        ],
        "a": 1,
        "why": "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Number",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "Invalid input"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Multiple Catch Blocks from memory.",
      "answer": "catch (NumberFormatException e) { } catch (IndexOutOfBoundsException e) { }"
    },
    "recap": [
      "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types.",
      "Multi-catch alternatives cannot be related by subclassing."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l12": {
    "objectives": [
      "Explain Nested Try Blocks",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch.",
    "why": "Recover locally when possible and handle broader failures outside.",
    "syntax": "try { try { /* work */ } finally { /* cleanup */ } } catch (Exception e) { }",
    "breakdown": [
      [
        "try { try { /* work */ } finally { /* cleanup */ } } catch (Exception e) { }",
        "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { try { throw new IllegalArgumentException(); } finally { System.out.println(\"Inner cleanup\"); } } catch (IllegalArgumentException e) { System.out.println(\"Outer catch\"); }\n    }\n}\n",
    "output": "Inner cleanup\nOuter catch",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { try { throw new IllegalArgumentException(); } finally { System.out.println(\"Inner cleanup\"); } } catch (IllegalArgumentException e) { System.out.println(\"Outer catch\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Inner catch / Continue",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { try { Integer.parseInt(\"x\"); } catch (NumberFormatException e) { System.out.println(\"Inner catch\"); } System.out.println(\"Continue\"); } catch (RuntimeException e) { System.out.println(\"Outer catch\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Avoid unnecessary nesting when a single try is clearer."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Inner catch / Continue",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { try { Integer.parseInt(\"x\"); } catch (NumberFormatException e) { System.out.println(\"Inner catch\"); } System.out.println(\"Continue\"); } catch (RuntimeException e) { System.out.println(\"Outer catch\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Where can an unhandled inner exception go?",
        "o": [
          "Outer matching catch",
          "Nowhere",
          "None of these"
        ],
        "a": 0,
        "why": "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Inner cleanup\nOuter catch"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Inner catch\nContinue",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Nested Try Blocks from memory.",
      "answer": "try { try { /* work */ } finally { /* cleanup */ } } catch (Exception e) { }"
    },
    "recap": [
      "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch.",
      "Avoid unnecessary nesting when a single try is clearer."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l13": {
    "objectives": [
      "Explain Custom Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior.",
    "why": "Use a meaningful domain-specific failure such as insufficient funds.",
    "syntax": "class FundsException extends Exception { FundsException(String m) { super(m); } }",
    "breakdown": [
      [
        "class FundsException extends Exception { FundsException(String m) { super(m); } }",
        "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "class FundsException extends Exception { FundsException(String m) { super(m); } }\nclass Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException(\"Insufficient funds\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Account.withdraw(150); } catch (FundsException e) { System.out.println(e.getMessage()); }\n    }\n}\n",
    "output": "Insufficient funds",
    "lines": [
      [
        "class FundsException extends Exception { FundsException(String m) { super(m); } }",
        "Declares a helper type used by the example."
      ],
      [
        "class Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException(\"Insufficient funds\"); } }",
        "Declares a helper type used by the example."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { Account.withdraw(150); } catch (FundsException e) { System.out.println(e.getMessage()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Success",
      "code": "class FundsException extends Exception { FundsException(String m) { super(m); } }\nclass Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException(\"Insufficient funds\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Account.withdraw(50); System.out.println(\"Success\"); } catch (FundsException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    "mistakes": [
      "Pass the message to super so getMessage returns it."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Success",
      "solution": "class FundsException extends Exception { FundsException(String m) { super(m); } }\nclass Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException(\"Insufficient funds\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Account.withdraw(50); System.out.println(\"Success\"); } catch (FundsException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which superclass makes this custom exception checked?",
        "o": [
          "RuntimeException",
          "None of these",
          "Exception"
        ],
        "a": 2,
        "why": "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Insufficient funds",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Success",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Custom Exceptions from memory.",
      "answer": "class FundsException extends Exception { FundsException(String m) { super(m); } }"
    },
    "recap": [
      "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior.",
      "Pass the message to super so getMessage returns it."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l14": {
    "objectives": [
      "Explain Common Java Exceptions",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions.",
    "why": "Recognizing the type helps locate and fix the underlying bug.",
    "syntax": "catch (ArrayIndexOutOfBoundsException e) { /* handle */ }",
    "breakdown": [
      [
        "catch (ArrayIndexOutOfBoundsException e) { /* handle */ }",
        "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try { int[] a={1}; System.out.println(a[3]); } catch (ArrayIndexOutOfBoundsException e) { System.out.println(\"Bad index\"); }\n    }\n}\n",
    "output": "Bad index",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try { int[] a={1}; System.out.println(a[3]); } catch (ArrayIndexOutOfBoundsException e) { System.out.println(\"Bad index\"); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Null reference",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { String s=null; System.out.println(s.length()); } catch (NullPointerException e) { System.out.println(\"Null reference\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Check array bounds and null references before use."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Null reference",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { String s=null; System.out.println(s.length()); } catch (NullPointerException e) { System.out.println(\"Null reference\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which exception is caused by calling a method on null?",
        "o": [
          "None of these",
          "NullPointerException",
          "IOException"
        ],
        "a": 1,
        "why": "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Bad index",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "Null reference"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Common Java Exceptions from memory.",
      "answer": "catch (ArrayIndexOutOfBoundsException e) { /* handle */ }"
    },
    "recap": [
      "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions.",
      "Check array bounds and null references before use."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m17-l15": {
    "objectives": [
      "Explain Exception Handling Best Practices",
      "Identify the exception and recovery path",
      "Trace and write a Java 8 example"
    ],
    "intro": "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources.",
    "why": "Automatic cleanup reduces resource leaks even when operations fail.",
    "syntax": "try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }",
    "breakdown": [
      [
        "try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }",
        "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources."
      ],
      [
        "Exception type",
        "Determines which catch can handle the failure."
      ],
      [
        "Control flow",
        "Trace normal execution and the matching handler."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }\n    }\n}\n",
    "output": "42",
    "lines": [
      [
        "",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Java starts execution here."
      ],
      [
        "try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }",
        "Executes the operations and handlers in order."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "}",
        "Closes the block."
      ]
    ],
    "practical": {
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 15",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try (java.util.Scanner s = new java.util.Scanner(\"7 8\")) { System.out.println(s.nextInt()+s.nextInt()); }\n    }\n}\n"
    },
    "mistakes": [
      "Java 8 requires resource declarations inside the try parentheses; do not use Java 9 resource-reference syntax."
    ],
    "guided": {
      "task": "Predict the output, then identify the exception and recovery path.",
      "hints": [
        "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 15",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try (java.util.Scanner s = new java.util.Scanner(\"7 8\")) { System.out.println(s.nextInt()+s.nextInt()); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What interface supports automatic resource closing?",
        "o": [
          "AutoCloseable",
          "Runnable",
          "None of these"
        ],
        "a": 0,
        "why": "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "42"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "15",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Exception Handling Best Practices from memory.",
      "answer": "try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }"
    },
    "recap": [
      "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources.",
      "Java 8 requires resource declarations inside the try parentheses; do not use Java 9 resource-reference syntax."
    ],
    "mastery": [
      "I can explain the exception and recovery path.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[17] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Division recovery",
      "task": "Handle division by zero. Expected ok: Zero",
      "hint": "Catch ArithmeticException.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        int d=0; try { System.out.println(9/d); } catch (ArithmeticException e) { System.out.println(\"Zero\"); }\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Array bounds",
      "task": "Handle an invalid index. Expected ok: Bounds",
      "hint": "Catch ArrayIndexOutOfBoundsException.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { int[] a={2}; System.out.println(a[1]); } catch (ArrayIndexOutOfBoundsException e) { System.out.println(\"Bounds\"); }\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Parse input",
      "task": "Handle invalid numeric text. Expected ok: Retry",
      "hint": "Use parseInt.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"no\"); } catch (NumberFormatException e) { System.out.println(\"Retry\"); }\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Cleanup",
      "task": "Print cleanup after work. Expected ok: Start / End",
      "hint": "Use finally.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { System.out.println(\"Start\"); } finally { System.out.println(\"End\"); }\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Validate score",
      "task": "Reject a negative score. Expected ok: Score",
      "hint": "Throw IllegalArgumentException.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { int score=-1; if(score<0) throw new IllegalArgumentException(\"Score\"); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Checked declaration",
      "task": "Demonstrate an unhandled checked exception. Expected compile: unreported exception",
      "hint": "IOException requires catch or throws.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        throw new java.io.IOException();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Catch ordering",
      "task": "Demonstrate unreachable specific catch. Expected compile: already been caught",
      "hint": "Put specific catch first.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"x\"); } catch (Exception e) {} catch (NumberFormatException e) {}\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Multi-catch restriction",
      "task": "Demonstrate related alternatives. Expected compile: related by subclassing",
      "hint": "Use unrelated exception types.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"x\"); } catch (RuntimeException | NumberFormatException e) {}\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Uncaught runtime failure",
      "task": "Observe an uncaught invalid cast. Expected runtime: ClassCastException",
      "hint": "Object type is String.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Object x=\"text\"; Integer n=(Integer)x;\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Nested recovery",
      "task": "Handle an inner failure outside. Expected ok: Close / Recover",
      "hint": "Use finally inside.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { try { throw new IllegalStateException(); } finally { System.out.println(\"Close\"); } } catch (IllegalStateException e) { System.out.println(\"Recover\"); }\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Custom withdrawal exception",
      "task": "Reject an excessive withdrawal with a checked exception. Expected ok: Insufficient funds",
      "hint": "Declare throws and catch at caller.",
      "solution": "class FundsException extends Exception { FundsException(String m) { super(m); } }\nclass Account { static void withdraw(int n) throws FundsException { if(n>100) throw new FundsException(\"Insufficient funds\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try { Account.withdraw(150); } catch (FundsException e) { System.out.println(e.getMessage()); }\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Automatic cleanup",
      "task": "Show reverse closing order even after a failure. Expected ok: Close B / Close A / Handled",
      "hint": "Declare two AutoCloseable resources.",
      "solution": "class Resource implements AutoCloseable { String name; Resource(String n){name=n;} public void close(){System.out.println(\"Close \"+name);} }\npublic class Example {\n    public static void main(String[] args) {\n        try (Resource a=new Resource(\"A\"); Resource b=new Resource(\"B\")) { throw new IllegalStateException(); } catch (IllegalStateException e) { System.out.println(\"Handled\"); }\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Suppressed exception",
      "task": "Inspect a close failure when the body also fails. Expected ok: Body / Close",
      "hint": "Use getSuppressed().",
      "solution": "class Resource implements AutoCloseable { public void close() throws Exception { throw new Exception(\"Close\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        try (Resource r=new Resource()) { throw new Exception(\"Body\"); } catch (Exception e) { System.out.println(e.getMessage()); System.out.println(e.getSuppressed()[0].getMessage()); }\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "What interrupts normal execution?",
      "o": [
        "A comment",
        "None of these",
        "An exception"
      ],
      "a": 2,
      "why": "An exception is an object describing an abnormal event that interrupts normal execution."
    },
    {
      "q": "Which usually represents a serious JVM problem?",
      "o": [
        "None of these",
        "Error",
        "NumberFormatException"
      ],
      "a": 1,
      "why": "Error and Exception are separate subclasses of Throwable. Errors usually indicate serious JVM or system problems; exceptions often represent recoverable conditions."
    },
    {
      "q": "What is the root of the hierarchy?",
      "o": [
        "Throwable",
        "Exception",
        "None of these"
      ],
      "a": 0,
      "why": "Throwable is the root. Exception includes RuntimeException and checked exceptions; Error is a separate branch."
    },
    {
      "q": "Which is checked?",
      "o": [
        "ArithmeticException",
        "None of these",
        "IOException"
      ],
      "a": 2,
      "why": "Checked exceptions must be caught or declared with throws. IOException is a checked exception."
    },
    {
      "q": "Which is unchecked?",
      "o": [
        "None of these",
        "NumberFormatException",
        "IOException"
      ],
      "a": 1,
      "why": "RuntimeException subclasses and Error subclasses are unchecked; the compiler does not require catch or throws."
    },
    {
      "q": "What belongs in try?",
      "o": [
        "Code that may throw",
        "Only comments",
        "None of these"
      ],
      "a": 0,
      "why": "A try block encloses code that may fail. An ordinary try needs catch or finally; try-with-resources may stand alone."
    },
    {
      "q": "When does catch run?",
      "o": [
        "Every time",
        "None of these",
        "When a matching exception is thrown"
      ],
      "a": 2,
      "why": "A catch block runs when a matching exception escapes its try block. The exception variable exposes details such as getMessage()."
    },
    {
      "q": "Does finally normally run after successful try?",
      "o": [
        "None of these",
        "Yes",
        "No"
      ],
      "a": 1,
      "why": "A finally block normally runs whether try succeeds or throws, including when returning. JVM termination can prevent it."
    },
    {
      "q": "Which keyword raises an exception object?",
      "o": [
        "throw",
        "throws",
        "None of these"
      ],
      "a": 0,
      "why": "throw explicitly raises a Throwable object. Execution leaves the current normal path."
    },
    {
      "q": "Where does throws appear?",
      "o": [
        "Inside a catch parameter only",
        "None of these",
        "Method declaration"
      ],
      "a": 2,
      "why": "A throws clause declares exceptions that may escape a method. It does not itself raise an exception."
    },
    {
      "q": "Which symbol separates multi-catch types?",
      "o": [
        "None of these",
        "|",
        "&&"
      ],
      "a": 1,
      "why": "Separate catch blocks can handle different exception types. Java 8 also supports multi-catch with | for unrelated types."
    },
    {
      "q": "Where can an unhandled inner exception go?",
      "o": [
        "Outer matching catch",
        "Nowhere",
        "None of these"
      ],
      "a": 0,
      "why": "A try block can contain another try. An exception not handled inside can propagate to an outer matching catch."
    },
    {
      "q": "Which superclass makes this custom exception checked?",
      "o": [
        "RuntimeException",
        "None of these",
        "Exception"
      ],
      "a": 2,
      "why": "A custom exception extends Exception for checked behavior or RuntimeException for unchecked behavior."
    },
    {
      "q": "Which exception is caused by calling a method on null?",
      "o": [
        "None of these",
        "NullPointerException",
        "IOException"
      ],
      "a": 1,
      "why": "ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException and NumberFormatException are common unchecked exceptions."
    },
    {
      "q": "What interface supports automatic resource closing?",
      "o": [
        "AutoCloseable",
        "Runnable",
        "None of these"
      ],
      "a": 0,
      "why": "Catch specific exceptions, preserve useful context, validate inputs, and use try-with-resources for AutoCloseable resources."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for Checked Exceptions from memory.",
      "answer": "catch (java.io.IOException e) { /* handle */ }"
    },
    {
      "prompt": "Write the syntax for finally from memory.",
      "answer": "try { /* work */ } finally { /* cleanup */ }"
    },
    {
      "prompt": "Write the syntax for throw from memory.",
      "answer": "throw new IllegalArgumentException(\"Invalid\");"
    },
    {
      "prompt": "Write the syntax for throws from memory.",
      "answer": "static void load() throws java.io.IOException { }"
    },
    {
      "prompt": "Write the syntax for Exception Handling Best Practices from memory.",
      "answer": "try (java.util.Scanner s = new java.util.Scanner(\"42\")) { System.out.println(s.nextInt()); }"
    }
  ]
};
