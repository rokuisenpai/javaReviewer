window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m18-l1": {
    "objectives": [
      "Explain Introduction to Wrapper Classes",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Wrapper classes represent primitive values as immutable objects.",
    "why": "Collections require reference types rather than primitives.",
    "syntax": "Integer n = Integer.valueOf(7);",
    "breakdown": [
      [
        "Integer n = Integer.valueOf(7);",
        "Wrapper classes represent primitive values as immutable objects."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n = Integer.valueOf(7); System.out.println(n.intValue());\n    }\n}\n",
    "output": "7",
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
        "Integer n = Integer.valueOf(7); System.out.println(n.intValue());",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 9",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<Integer> a = new java.util.ArrayList<>(); a.add(9); System.out.println(a.get(0));\n    }\n}\n"
    },
    "mistakes": [
      "Use Integer, not int, as a generic type argument."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Wrapper classes represent primitive values as immutable objects.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 9",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<Integer> a = new java.util.ArrayList<>(); a.add(9); System.out.println(a.get(0));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which type can be a generic argument?",
        "o": [
          "int",
          "None of these",
          "Integer"
        ],
        "a": 2,
        "why": "Wrapper classes represent primitive values as immutable objects."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "7",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "9",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Wrapper Classes from memory.",
      "answer": "Integer n = Integer.valueOf(7);"
    },
    "recap": [
      "Wrapper classes represent primitive values as immutable objects.",
      "Use Integer, not int, as a generic type argument."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l2": {
    "objectives": [
      "Explain Primitive vs Wrapper Types",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "A primitive stores a value; a wrapper reference refers to an object or null.",
    "why": "Choose primitives for simple arithmetic and wrappers when an object is required.",
    "syntax": "int x = 5; Integer y = x;",
    "breakdown": [
      [
        "int x = 5; Integer y = x;",
        "A primitive stores a value; a wrapper reference refers to an object or null."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        int x=5; Integer y=x; System.out.println(x+y);\n    }\n}\n",
    "output": "10",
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
        "int x=5; Integer y=x; System.out.println(x+y);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer x=null; System.out.println(x == null);\n    }\n}\n"
    },
    "mistakes": [
      "A null wrapper cannot safely be unboxed."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "A primitive stores a value; a wrapper reference refers to an object or null.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer x=null; System.out.println(x == null);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which can hold null?",
        "o": [
          "None of these",
          "Integer",
          "int"
        ],
        "a": 1,
        "why": "A primitive stores a value; a wrapper reference refers to an object or null."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "10",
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
          "true"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Primitive vs Wrapper Types from memory.",
      "answer": "int x = 5; Integer y = x;"
    },
    "recap": [
      "A primitive stores a value; a wrapper reference refers to an object or null.",
      "A null wrapper cannot safely be unboxed."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l3": {
    "objectives": [
      "Explain Byte",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Byte wraps the signed 8-bit byte type, ranging from -128 to 127.",
    "why": "Use it when an API needs a small integer object.",
    "syntax": "Byte b = Byte.valueOf(\"12\");",
    "breakdown": [
      [
        "Byte b = Byte.valueOf(\"12\");",
        "Byte wraps the signed 8-bit byte type, ranging from -128 to 127."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Byte b=Byte.valueOf(\"12\"); System.out.println(b);\n    }\n}\n",
    "output": "12",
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
        "Byte b=Byte.valueOf(\"12\"); System.out.println(b);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: -128 / 127",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Byte.MIN_VALUE); System.out.println(Byte.MAX_VALUE);\n    }\n}\n"
    },
    "mistakes": [
      "Byte.valueOf(\"128\") throws NumberFormatException."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Byte wraps the signed 8-bit byte type, ranging from -128 to 127.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: -128 / 127",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Byte.MIN_VALUE); System.out.println(Byte.MAX_VALUE);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is Byte.MAX_VALUE?",
        "o": [
          "127",
          "128",
          "None of these"
        ],
        "a": 0,
        "why": "Byte wraps the signed 8-bit byte type, ranging from -128 to 127."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "12"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "-128\n127",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Byte from memory.",
      "answer": "Byte b = Byte.valueOf(\"12\");"
    },
    "recap": [
      "Byte wraps the signed 8-bit byte type, ranging from -128 to 127.",
      "Byte.valueOf(\"128\") throws NumberFormatException."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l4": {
    "objectives": [
      "Explain Short",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Short wraps the signed 16-bit short type.",
    "why": "It represents small whole numbers as objects.",
    "syntax": "Short s = Short.valueOf(\"300\");",
    "breakdown": [
      [
        "Short s = Short.valueOf(\"300\");",
        "Short wraps the signed 16-bit short type."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Short s=Short.valueOf(\"300\"); System.out.println(s);\n    }\n}\n",
    "output": "300",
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
        "Short s=Short.valueOf(\"300\"); System.out.println(s);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 32767",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Short.MAX_VALUE);\n    }\n}\n"
    },
    "mistakes": [
      "Do not assume every int fits in a short."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Short wraps the signed 16-bit short type.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 32767",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Short.MAX_VALUE);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is Short.MAX_VALUE?",
        "o": [
          "65535",
          "None of these",
          "32767"
        ],
        "a": 2,
        "why": "Short wraps the signed 16-bit short type."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "300",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "32767",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Short from memory.",
      "answer": "Short s = Short.valueOf(\"300\");"
    },
    "recap": [
      "Short wraps the signed 16-bit short type.",
      "Do not assume every int fits in a short."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l5": {
    "objectives": [
      "Explain Integer",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Integer wraps int and provides parsing, comparison and conversion utilities.",
    "why": "Convert whole-number input and store integer objects in collections.",
    "syntax": "Integer n = Integer.valueOf(\"42\");",
    "breakdown": [
      [
        "Integer n = Integer.valueOf(\"42\");",
        "Integer wraps int and provides parsing, comparison and conversion utilities."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=Integer.valueOf(\"42\"); System.out.println(n+1);\n    }\n}\n",
    "output": "43",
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
        "Integer n=Integer.valueOf(\"42\"); System.out.println(n+1);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true / true",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=127,b=127; System.out.println(a==b); System.out.println(a.equals(b));\n    }\n}\n"
    },
    "mistakes": [
      "Boxed constant ints from -128 to 127 share identity; do not rely on identity outside this range. Use equals for value comparison."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Integer wraps int and provides parsing, comparison and conversion utilities.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true / true",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=127,b=127; System.out.println(a==b); System.out.println(a.equals(b));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which compares wrapper values?",
        "o": [
          "None of these",
          "equals()",
          "== always"
        ],
        "a": 1,
        "why": "Integer wraps int and provides parsing, comparison and conversion utilities."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "43",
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
          "true\ntrue"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Integer from memory.",
      "answer": "Integer n = Integer.valueOf(\"42\");"
    },
    "recap": [
      "Integer wraps int and provides parsing, comparison and conversion utilities.",
      "Boxed constant ints from -128 to 127 share identity; do not rely on identity outside this range. Use equals for value comparison."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l6": {
    "objectives": [
      "Explain Long",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Long wraps signed 64-bit long values.",
    "why": "Use long for whole numbers beyond int range.",
    "syntax": "Long n = Long.valueOf(3000000000L);",
    "breakdown": [
      [
        "Long n = Long.valueOf(3000000000L);",
        "Long wraps signed 64-bit long values."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Long n=Long.valueOf(3000000000L); System.out.println(n);\n    }\n}\n",
    "output": "3000000000",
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
        "Long n=Long.valueOf(3000000000L); System.out.println(n);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 4000000000",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Long.parseLong(\"4000000000\"));\n    }\n}\n"
    },
    "mistakes": [
      "Use L for large long literals."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Long wraps signed 64-bit long values.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 4000000000",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Long.parseLong(\"4000000000\"));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which suffix marks a long literal?",
        "o": [
          "L",
          "F",
          "None of these"
        ],
        "a": 0,
        "why": "Long wraps signed 64-bit long values."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "3000000000"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "4000000000",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Long from memory.",
      "answer": "Long n = Long.valueOf(3000000000L);"
    },
    "recap": [
      "Long wraps signed 64-bit long values.",
      "Use L for large long literals."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l7": {
    "objectives": [
      "Explain Float",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Float wraps the 32-bit floating-point float type.",
    "why": "It supports fractional values with limited precision.",
    "syntax": "Float f = Float.valueOf(1.5f);",
    "breakdown": [
      [
        "Float f = Float.valueOf(1.5f);",
        "Float wraps the 32-bit floating-point float type."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Float f=Float.valueOf(1.5f); System.out.println(f);\n    }\n}\n",
    "output": "1.5",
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
        "Float f=Float.valueOf(1.5f); System.out.println(f);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 5.0",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Float.parseFloat(\"2.5\")*2);\n    }\n}\n"
    },
    "mistakes": [
      "Decimal literals are double unless marked f or F."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Float wraps the 32-bit floating-point float type.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 5.0",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Float.parseFloat(\"2.5\")*2);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which suffix marks a float literal?",
        "o": [
          "L",
          "None of these",
          "f"
        ],
        "a": 2,
        "why": "Float wraps the 32-bit floating-point float type."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "1.5",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "5.0",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Float from memory.",
      "answer": "Float f = Float.valueOf(1.5f);"
    },
    "recap": [
      "Float wraps the 32-bit floating-point float type.",
      "Decimal literals are double unless marked f or F."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l8": {
    "objectives": [
      "Explain Double",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Double wraps the 64-bit floating-point double type.",
    "why": "It is useful for decimal measurements and calculations.",
    "syntax": "Double d = Double.valueOf(2.5);",
    "breakdown": [
      [
        "Double d = Double.valueOf(2.5);",
        "Double wraps the 64-bit floating-point double type."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Double d=Double.valueOf(2.5); System.out.println(d*2);\n    }\n}\n",
    "output": "5.0",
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
        "Double d=Double.valueOf(2.5); System.out.println(d*2);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Double.isNaN(Double.NaN));\n    }\n}\n"
    },
    "mistakes": [
      "Floating-point values are not exact decimal money representations."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Double wraps the 64-bit floating-point double type.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Double.isNaN(Double.NaN));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method checks for NaN?",
        "o": [
          "None of these",
          "Double.isNaN()",
          "Double.parseInt()"
        ],
        "a": 1,
        "why": "Double wraps the 64-bit floating-point double type."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "5.0",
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
          "true"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Double from memory.",
      "answer": "Double d = Double.valueOf(2.5);"
    },
    "recap": [
      "Double wraps the 64-bit floating-point double type.",
      "Floating-point values are not exact decimal money representations."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l9": {
    "objectives": [
      "Explain Character",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Character wraps a char, a UTF-16 code unit, and offers character tests.",
    "why": "Validate letters and digits in input.",
    "syntax": "Character c = Character.valueOf('a');",
    "breakdown": [
      [
        "Character c = Character.valueOf('a');",
        "Character wraps a char, a UTF-16 code unit, and offers character tests."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Character c=Character.valueOf('a'); System.out.println(Character.toUpperCase(c));\n    }\n}\n",
    "output": "A",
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
        "Character c=Character.valueOf('a'); System.out.println(Character.toUpperCase(c));",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Character.isDigit('7'));\n    }\n}\n"
    },
    "mistakes": [
      "Use single quotes for char literals."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Character wraps a char, a UTF-16 code unit, and offers character tests.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Character.isDigit('7'));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which tests whether a character is a digit?",
        "o": [
          "Character.isDigit()",
          "Character.parseInt()",
          "None of these"
        ],
        "a": 0,
        "why": "Character wraps a char, a UTF-16 code unit, and offers character tests."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "A"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "true",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Character from memory.",
      "answer": "Character c = Character.valueOf('a');"
    },
    "recap": [
      "Character wraps a char, a UTF-16 code unit, and offers character tests.",
      "Use single quotes for char literals."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l10": {
    "objectives": [
      "Explain Boolean",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case.",
    "why": "Convert configuration text into flags.",
    "syntax": "Boolean b = Boolean.valueOf(\"TRUE\");",
    "breakdown": [
      [
        "Boolean b = Boolean.valueOf(\"TRUE\");",
        "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Boolean b=Boolean.valueOf(\"TRUE\"); System.out.println(b);\n    }\n}\n",
    "output": "true",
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
        "Boolean b=Boolean.valueOf(\"TRUE\"); System.out.println(b);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: false",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Boolean.parseBoolean(\"yes\"));\n    }\n}\n"
    },
    "mistakes": [
      "Boolean.parseBoolean does not throw for unrecognized text; it returns false."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: false",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Boolean.parseBoolean(\"yes\"));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does parseBoolean(\"yes\") return?",
        "o": [
          "true",
          "None of these",
          "false"
        ],
        "a": 2,
        "why": "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "true",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "false",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Boolean from memory.",
      "answer": "Boolean b = Boolean.valueOf(\"TRUE\");"
    },
    "recap": [
      "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case.",
      "Boolean.parseBoolean does not throw for unrecognized text; it returns false."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l11": {
    "objectives": [
      "Explain Autoboxing",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Autoboxing automatically converts a primitive to its corresponding wrapper.",
    "why": "Add primitive values to collections of wrappers conveniently.",
    "syntax": "Integer n = 10;",
    "breakdown": [
      [
        "Integer n = 10;",
        "Autoboxing automatically converts a primitive to its corresponding wrapper."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=10; System.out.println(n.getClass().getSimpleName());\n    }\n}\n",
    "output": "Integer",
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
        "Integer n=10; System.out.println(n.getClass().getSimpleName());",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 12",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<Integer> a=new java.util.ArrayList<>(); a.add(12); System.out.println(a.get(0));\n    }\n}\n"
    },
    "mistakes": [
      "Autoboxing does not convert int directly into Long."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Autoboxing automatically converts a primitive to its corresponding wrapper.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 12",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<Integer> a=new java.util.ArrayList<>(); a.add(12); System.out.println(a.get(0));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is int to Integer conversion called?",
        "o": [
          "None of these",
          "Autoboxing",
          "Unboxing"
        ],
        "a": 1,
        "why": "Autoboxing automatically converts a primitive to its corresponding wrapper."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Integer",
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
          "12"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Autoboxing from memory.",
      "answer": "Integer n = 10;"
    },
    "recap": [
      "Autoboxing automatically converts a primitive to its corresponding wrapper.",
      "Autoboxing does not convert int directly into Long."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l12": {
    "objectives": [
      "Explain Unboxing",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Unboxing automatically extracts a primitive value from a wrapper.",
    "why": "Perform arithmetic on values retrieved from collections.",
    "syntax": "Integer n = 10; int x = n;",
    "breakdown": [
      [
        "Integer n = 10; int x = n;",
        "Unboxing automatically extracts a primitive value from a wrapper."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=10; int x=n; System.out.println(x+2);\n    }\n}\n",
    "output": "12",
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
        "Integer n=10; int x=n; System.out.println(x+2);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Missing",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=null; if(n!=null) System.out.println(n.intValue()); else System.out.println(\"Missing\");\n    }\n}\n"
    },
    "mistakes": [
      "Unboxing null throws NullPointerException."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Unboxing automatically extracts a primitive value from a wrapper.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Missing",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=null; if(n!=null) System.out.println(n.intValue()); else System.out.println(\"Missing\");\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What happens when null Integer is unboxed?",
        "o": [
          "NullPointerException",
          "It becomes zero",
          "None of these"
        ],
        "a": 0,
        "why": "Unboxing automatically extracts a primitive value from a wrapper."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "12"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Missing",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Unboxing from memory.",
      "answer": "Integer n = 10; int x = n;"
    },
    "recap": [
      "Unboxing automatically extracts a primitive value from a wrapper.",
      "Unboxing null throws NullPointerException."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l13": {
    "objectives": [
      "Explain Parsing Strings into Numbers",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Parsing interprets numeric text as a numeric value.",
    "why": "Convert user input before doing arithmetic.",
    "syntax": "int n = Integer.parseInt(\"25\");",
    "breakdown": [
      [
        "int n = Integer.parseInt(\"25\");",
        "Parsing interprets numeric text as a numeric value."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        int n=Integer.parseInt(\"25\"); System.out.println(n+5);\n    }\n}\n",
    "output": "30",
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
        "int n=Integer.parseInt(\"25\"); System.out.println(n+5);",
        "Evaluates the expressions and prints the resulting values."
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
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"abc\"); } catch(NumberFormatException e) { System.out.println(\"Invalid\"); }\n    }\n}\n"
    },
    "mistakes": [
      "Trim surrounding whitespace before parsing integers if needed."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Parsing interprets numeric text as a numeric value.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Invalid",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        try { Integer.parseInt(\"abc\"); } catch(NumberFormatException e) { System.out.println(\"Invalid\"); }\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which exception indicates invalid integer text?",
        "o": [
          "NullPointerException always",
          "None of these",
          "NumberFormatException"
        ],
        "a": 2,
        "why": "Parsing interprets numeric text as a numeric value."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "30",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Invalid",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Parsing Strings into Numbers from memory.",
      "answer": "int n = Integer.parseInt(\"25\");"
    },
    "recap": [
      "Parsing interprets numeric text as a numeric value.",
      "Trim surrounding whitespace before parsing integers if needed."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l14": {
    "objectives": [
      "Explain valueOf()",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods.",
    "why": "Use a wrapper when an object is needed.",
    "syntax": "Integer n = Integer.valueOf(\"42\");",
    "breakdown": [
      [
        "Integer n = Integer.valueOf(\"42\");",
        "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=Integer.valueOf(\"42\"); System.out.println(n.getClass().getSimpleName());\n    }\n}\n",
    "output": "Integer",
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
        "Integer n=Integer.valueOf(\"42\"); System.out.println(n.getClass().getSimpleName());",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=Integer.valueOf(1000), b=Integer.valueOf(1000); System.out.println(a.equals(b));\n    }\n}\n"
    },
    "mistakes": [
      "Do not assume valueOf always creates a new object."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=Integer.valueOf(1000), b=Integer.valueOf(1000); System.out.println(a.equals(b));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does Integer.valueOf(\"42\") return?",
        "o": [
          "None of these",
          "Integer",
          "int"
        ],
        "a": 1,
        "why": "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Integer",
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
          "true"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for valueOf() from memory.",
      "answer": "Integer n = Integer.valueOf(\"42\");"
    },
    "recap": [
      "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods.",
      "Do not assume valueOf always creates a new object."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l15": {
    "objectives": [
      "Explain parseInt()",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base.",
    "why": "Read quantities and convert binary or hexadecimal strings.",
    "syntax": "int n = Integer.parseInt(\"101\", 2);",
    "breakdown": [
      [
        "int n = Integer.parseInt(\"101\", 2);",
        "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\"101\",2));\n    }\n}\n",
    "output": "5",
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
        "System.out.println(Integer.parseInt(\"101\",2));",
        "Evaluates the expressions and prints the resulting values."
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
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\" 42 \".trim()));\n    }\n}\n"
    },
    "mistakes": [
      "Decimal fractions and out-of-range integers cause NumberFormatException."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 42",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\" 42 \".trim()));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is parseInt(\"101\",2)?",
        "o": [
          "5",
          "101",
          "None of these"
        ],
        "a": 0,
        "why": "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "5"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "42",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for parseInt() from memory.",
      "answer": "int n = Integer.parseInt(\"101\", 2);"
    },
    "recap": [
      "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base.",
      "Decimal fractions and out-of-range integers cause NumberFormatException."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m18-l16": {
    "objectives": [
      "Explain parseDouble()",
      "Distinguish primitive and wrapper values",
      "Trace and write a Java 8 example"
    ],
    "intro": "Double.parseDouble returns a primitive double from floating-point text.",
    "why": "Read decimal measurements and calculate totals.",
    "syntax": "double d = Double.parseDouble(\"2.5\");",
    "breakdown": [
      [
        "double d = Double.parseDouble(\"2.5\");",
        "Double.parseDouble returns a primitive double from floating-point text."
      ],
      [
        "Wrapper type",
        "An object type corresponding to a primitive."
      ],
      [
        "Conversion",
        "Trace the value and its type before and after each operation."
      ]
    ],
    "example": "\npublic class Example {\n    public static void main(String[] args) {\n        double d=Double.parseDouble(\"2.5\"); System.out.println(d*4);\n    }\n}\n",
    "output": "10.0",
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
        "double d=Double.parseDouble(\"2.5\"); System.out.println(d*4);",
        "Evaluates the expressions and prints the resulting values."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 100.0",
      "code": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Double.parseDouble(\"1e2\"));\n    }\n}\n"
    },
    "mistakes": [
      "NaN and Infinity are accepted; validate finiteness when required."
    ],
    "guided": {
      "task": "Predict the output, then identify the value and conversion.",
      "hints": [
        "Double.parseDouble returns a primitive double from floating-point text.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 100.0",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Double.parseDouble(\"1e2\"));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What type does Double.parseDouble return?",
        "o": [
          "Double",
          "None of these",
          "double"
        ],
        "a": 2,
        "why": "Double.parseDouble returns a primitive double from floating-point text."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "10.0",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "100.0",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for parseDouble() from memory.",
      "answer": "double d = Double.parseDouble(\"2.5\");"
    },
    "recap": [
      "Double.parseDouble returns a primitive double from floating-point text.",
      "NaN and Infinity are accepted; validate finiteness when required."
    ],
    "mastery": [
      "I can explain the wrapper and conversion.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[18] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Box a number",
      "task": "Store 8 in an Integer. Expected ok: 8",
      "hint": "Use autoboxing.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=8; System.out.println(n);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Byte range",
      "task": "Print minimum byte. Expected ok: -128",
      "hint": "Use Byte.MIN_VALUE.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Byte.MIN_VALUE);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Parse a quantity",
      "task": "Convert text to int and add 2. Expected ok: 10",
      "hint": "Use parseInt.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Integer.parseInt(\"8\")+2);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Decimal conversion",
      "task": "Double a decimal input. Expected ok: 7.0",
      "hint": "Use parseDouble.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Double.parseDouble(\"3.5\")*2);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Character test",
      "task": "Check whether A is a letter. Expected ok: true",
      "hint": "Use isLetter.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Character.isLetter('A'));\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Generic primitive error",
      "task": "Observe why int cannot be a generic argument. Expected compile: unexpected type",
      "hint": "Use Integer instead.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<int> a;\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid widening and boxing",
      "task": "Observe int cannot box directly to Long. Expected compile: incompatible types",
      "hint": "Use 1L.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Long n=1;\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid number",
      "task": "Observe uncaught invalid numeric text. Expected runtime: NumberFormatException",
      "hint": "Use valid integer text or catch the exception.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer.parseInt(\"abc\");\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Null unboxing",
      "task": "Observe uncaught null unboxing. Expected runtime: NullPointerException",
      "hint": "Check null before conversion.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer n=null; int x=n;\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Wrapper comparison",
      "task": "Compare distinct objects by identity and value. Expected ok: false / true",
      "hint": "Use equals for values.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=new Integer(1000), b=new Integer(1000); System.out.println(a==b); System.out.println(a.equals(b));\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Integer cache",
      "task": "Compare cached constants and explain why identity is not a value test. Expected ok: true / true",
      "hint": "Use constants in the guaranteed range.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        Integer a=127,b=127; System.out.println(a==b); System.out.println(a.equals(b));\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Validated input",
      "task": "Reject invalid and out-of-range quantities. Expected ok: Accepted / Invalid / Rejected",
      "hint": "Catch NumberFormatException and test range.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        for(String s:new String[]{\"12\",\"bad\",\"-1\"}) { try { int n=Integer.parseInt(s); System.out.println(n>=0 ? \"Accepted\" : \"Rejected\"); } catch(NumberFormatException e) { System.out.println(\"Invalid\"); } }\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Collection average",
      "task": "Parse three values, store wrappers and calculate average. Expected ok: 4.0",
      "hint": "Use ArrayList<Integer> and unboxing.",
      "solution": "\npublic class Example {\n    public static void main(String[] args) {\n        java.util.ArrayList<Integer> a=new java.util.ArrayList<>(); for(String s:new String[]{\"2\",\"4\",\"6\"}) a.add(Integer.valueOf(s)); int sum=0; for(int n:a) sum+=n; System.out.println((double)sum/a.size());\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "Which type can be a generic argument?",
      "o": [
        "int",
        "None of these",
        "Integer"
      ],
      "a": 2,
      "why": "Wrapper classes represent primitive values as immutable objects."
    },
    {
      "q": "Which can hold null?",
      "o": [
        "None of these",
        "Integer",
        "int"
      ],
      "a": 1,
      "why": "A primitive stores a value; a wrapper reference refers to an object or null."
    },
    {
      "q": "What is Byte.MAX_VALUE?",
      "o": [
        "127",
        "128",
        "None of these"
      ],
      "a": 0,
      "why": "Byte wraps the signed 8-bit byte type, ranging from -128 to 127."
    },
    {
      "q": "What is Short.MAX_VALUE?",
      "o": [
        "65535",
        "None of these",
        "32767"
      ],
      "a": 2,
      "why": "Short wraps the signed 16-bit short type."
    },
    {
      "q": "Which compares wrapper values?",
      "o": [
        "None of these",
        "equals()",
        "== always"
      ],
      "a": 1,
      "why": "Integer wraps int and provides parsing, comparison and conversion utilities."
    },
    {
      "q": "Which suffix marks a long literal?",
      "o": [
        "L",
        "F",
        "None of these"
      ],
      "a": 0,
      "why": "Long wraps signed 64-bit long values."
    },
    {
      "q": "Which suffix marks a float literal?",
      "o": [
        "L",
        "None of these",
        "f"
      ],
      "a": 2,
      "why": "Float wraps the 32-bit floating-point float type."
    },
    {
      "q": "Which method checks for NaN?",
      "o": [
        "None of these",
        "Double.isNaN()",
        "Double.parseInt()"
      ],
      "a": 1,
      "why": "Double wraps the 64-bit floating-point double type."
    },
    {
      "q": "Which tests whether a character is a digit?",
      "o": [
        "Character.isDigit()",
        "Character.parseInt()",
        "None of these"
      ],
      "a": 0,
      "why": "Character wraps a char, a UTF-16 code unit, and offers character tests."
    },
    {
      "q": "What does parseBoolean(\"yes\") return?",
      "o": [
        "true",
        "None of these",
        "false"
      ],
      "a": 2,
      "why": "Boolean wraps true or false. parseBoolean returns true only for text equal to true ignoring case."
    },
    {
      "q": "What is int to Integer conversion called?",
      "o": [
        "None of these",
        "Autoboxing",
        "Unboxing"
      ],
      "a": 1,
      "why": "Autoboxing automatically converts a primitive to its corresponding wrapper."
    },
    {
      "q": "What happens when null Integer is unboxed?",
      "o": [
        "NullPointerException",
        "It becomes zero",
        "None of these"
      ],
      "a": 0,
      "why": "Unboxing automatically extracts a primitive value from a wrapper."
    },
    {
      "q": "Which exception indicates invalid integer text?",
      "o": [
        "NullPointerException always",
        "None of these",
        "NumberFormatException"
      ],
      "a": 2,
      "why": "Parsing interprets numeric text as a numeric value."
    },
    {
      "q": "What does Integer.valueOf(\"42\") return?",
      "o": [
        "None of these",
        "Integer",
        "int"
      ],
      "a": 1,
      "why": "Numeric wrapper valueOf methods return wrapper objects; Boolean and Character also provide valueOf methods."
    },
    {
      "q": "What is parseInt(\"101\",2)?",
      "o": [
        "5",
        "101",
        "None of these"
      ],
      "a": 0,
      "why": "Integer.parseInt returns a primitive int from valid integer text; an optional radix selects the base."
    },
    {
      "q": "What type does Double.parseDouble return?",
      "o": [
        "Double",
        "None of these",
        "double"
      ],
      "a": 2,
      "why": "Double.parseDouble returns a primitive double from floating-point text."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for Integer from memory.",
      "answer": "Integer n = Integer.valueOf(\"42\");"
    },
    {
      "prompt": "Write the syntax for Autoboxing from memory.",
      "answer": "Integer n = 10;"
    },
    {
      "prompt": "Write the syntax for Unboxing from memory.",
      "answer": "Integer n = 10; int x = n;"
    },
    {
      "prompt": "Write the syntax for parseInt() from memory.",
      "answer": "int n = Integer.parseInt(\"101\", 2);"
    },
    {
      "prompt": "Write the syntax for parseDouble() from memory.",
      "answer": "double d = Double.parseDouble(\"2.5\");"
    }
  ]
};
