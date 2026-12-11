/* Module 6: String Class — Java SE 8 */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m6-l1": {
    "objectives": [
      "Explain Introduction to String in Java SE 8",
      "Predict the result of s",
      "Write and test a related Java expression"
    ],
    "intro": "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes.",
    "why": "Names, messages and identifiers are text.",
    "syntax": "String s = \"Java\";\nSystem.out.println(s);",
    "breakdown": [
      [
        "String s = \"Java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s",
        "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s);\n    }\n}",
    "output": "Java",
    "lines": [
      [
        "String s = \"Java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s",
        "Evaluates to Java."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Names, messages and identifiers are text. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(\"Hello\");\n    }\n}"
    },
    "mistakes": [
      "Single quotes represent a char, not a String.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes.",
        "The printed result is Java."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print \"Hello\". Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(\"Hello\");\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Java",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "Hello",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression \"Hello\" evaluates to Hello."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes.",
          "The operation always changes the original String."
        ],
        "a": 2,
        "why": "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s",
      "answer": "System.out.println(s);"
    },
    "recap": [
      "A String is an object representing a sequence of UTF-16 code units. Text literals use double quotes.",
      "Single quotes represent a char, not a String."
    ],
    "mastery": [
      "I can explain Introduction to String.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l2": {
    "objectives": [
      "Explain String Declaration in Java SE 8",
      "Predict the result of s",
      "Write and test a related Java expression"
    ],
    "intro": "Declare a reference using the capitalized type String. A local reference must be assigned before reading it.",
    "why": "A declared type tells Java which operations are available.",
    "syntax": "String s;\ns = \"Ready\";\nSystem.out.println(s);",
    "breakdown": [
      [
        "String s;\ns = \"Ready\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s",
        "Declare a reference using the capitalized type String. A local reference must be assigned before reading it."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s;\n        s = \"Ready\";\n        System.out.println(s);\n    }\n}",
    "output": "Ready",
    "lines": [
      [
        "String s;",
        "Declares or prepares the variable used below."
      ],
      [
        "s = \"Ready\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s",
        "Evaluates to Ready."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "A declared type tells Java which operations are available. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s;\n        s = \"Ready\";\n        System.out.println(\"Student\");\n    }\n}"
    },
    "mistakes": [
      "string is not the Java type name.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "Declare a reference using the capitalized type String. A local reference must be assigned before reading it.",
        "The printed result is Ready."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print \"Student\". Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s;\n        s = \"Ready\";\n        System.out.println(\"Student\");\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "Ready"
        ],
        "a": 3,
        "why": "Declare a reference using the capitalized type String. A local reference must be assigned before reading it."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Student",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression \"Student\" evaluates to Student."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "Declare a reference using the capitalized type String. A local reference must be assigned before reading it.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "Declare a reference using the capitalized type String. A local reference must be assigned before reading it."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s",
      "answer": "System.out.println(s);"
    },
    "recap": [
      "Declare a reference using the capitalized type String. A local reference must be assigned before reading it.",
      "string is not the Java type name."
    ],
    "mastery": [
      "I can explain String Declaration.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l3": {
    "objectives": [
      "Explain String Initialization in Java SE 8",
      "Predict the result of s",
      "Write and test a related Java expression"
    ],
    "intro": "Initialize a String with a literal or a constructor. Literals can share pooled objects.",
    "why": "Initialize text before using its methods.",
    "syntax": "String s = new String(\"Java\");\nSystem.out.println(s);",
    "breakdown": [
      [
        "String s = new String(\"Java\");",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s",
        "Initialize a String with a literal or a constructor. Literals can share pooled objects."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(s);\n    }\n}",
    "output": "Java",
    "lines": [
      [
        "String s = new String(\"Java\");",
        "Declares or prepares the variable used below."
      ],
      [
        "s",
        "Evaluates to Java."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Initialize text before using its methods. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(new String(\"Code\"));\n    }\n}"
    },
    "mistakes": [
      "Do not use == to compare text contents.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "Initialize a String with a literal or a constructor. Literals can share pooled objects.",
        "The printed result is Java."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print new String(\"Code\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(new String(\"Code\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "No output",
          "Java",
          "Compile error"
        ],
        "a": 2,
        "why": "Initialize a String with a literal or a constructor. Literals can share pooled objects."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "Code"
        ],
        "a": 3,
        "why": "The expression new String(\"Code\") evaluates to Code."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Initialize a String with a literal or a constructor. Literals can share pooled objects.",
          "Always use == to compare text contents.",
          "All String operations return int.",
          "Java String indexes always start at 1."
        ],
        "a": 0,
        "why": "Initialize a String with a literal or a constructor. Literals can share pooled objects."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s",
      "answer": "System.out.println(s);"
    },
    "recap": [
      "Initialize a String with a literal or a constructor. Literals can share pooled objects.",
      "Do not use == to compare text contents."
    ],
    "mastery": [
      "I can explain String Initialization.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l4": {
    "objectives": [
      "Explain String Immutability in Java SE 8",
      "Predict the result of s",
      "Write and test a related Java expression"
    ],
    "intro": "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object.",
    "why": "Shared strings remain safe from accidental edits.",
    "syntax": "String s = \"java\";\ns.toUpperCase();\nSystem.out.println(s);",
    "breakdown": [
      [
        "String s = \"java\";\ns.toUpperCase();",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s",
        "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        s.toUpperCase();\n        System.out.println(s);\n    }\n}",
    "output": "java",
    "lines": [
      [
        "String s = \"java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.toUpperCase();",
        "Declares or prepares the variable used below."
      ],
      [
        "s",
        "Evaluates to java."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Shared strings remain safe from accidental edits. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        s.toUpperCase();\n        System.out.println(s.toUpperCase());\n    }\n}"
    },
    "mistakes": [
      "Ignoring a returned String does not update the variable.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object.",
        "The printed result is java."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.toUpperCase(). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        s.toUpperCase();\n        System.out.println(s.toUpperCase());\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "No output",
          "java",
          "Compile error",
          "null"
        ],
        "a": 1,
        "why": "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "No output",
          "An exception",
          "JAVA",
          "Compile error"
        ],
        "a": 2,
        "why": "The expression s.toUpperCase() evaluates to JAVA."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object."
        ],
        "a": 3,
        "why": "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s",
      "answer": "System.out.println(s);"
    },
    "recap": [
      "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object.",
      "Ignoring a returned String does not update the variable."
    ],
    "mastery": [
      "I can explain String Immutability.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l5": {
    "objectives": [
      "Explain String Length in Java SE 8",
      "Predict the result of s.length()",
      "Write and test a related Java expression"
    ],
    "intro": "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units.",
    "why": "Length helps validate input and set loop bounds.",
    "syntax": "String s = \"Hi Java\";\nSystem.out.println(s.length());",
    "breakdown": [
      [
        "String s = \"Hi Java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.length()",
        "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Hi Java\";\n        System.out.println(s.length());\n    }\n}",
    "output": "7",
    "lines": [
      [
        "String s = \"Hi Java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.length()",
        "Evaluates to 7."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Length helps validate input and set loop bounds. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Hi Java\";\n        System.out.println(\"\".length());\n    }\n}"
    },
    "mistakes": [
      "Use length() for String, not the array field length.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units.",
        "The printed result is 7."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print \"\".length(). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Hi Java\";\n        System.out.println(\"\".length());\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "7",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "0",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression \"\".length() evaluates to 0."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units.",
          "The operation always changes the original String."
        ],
        "a": 2,
        "why": "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.length()",
      "answer": "System.out.println(s.length());"
    },
    "recap": [
      "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units.",
      "Use length() for String, not the array field length."
    ],
    "mastery": [
      "I can explain String Length.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l6": {
    "objectives": [
      "Explain charAt() in Java SE 8",
      "Predict the result of s.charAt(1)",
      "Write and test a related Java expression"
    ],
    "intro": "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one.",
    "why": "Read individual letters when scanning text.",
    "syntax": "String s = \"Java\";\nSystem.out.println(s.charAt(1));",
    "breakdown": [
      [
        "String s = \"Java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.charAt(1)",
        "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.charAt(1));\n    }\n}",
    "output": "a",
    "lines": [
      [
        "String s = \"Java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.charAt(1)",
        "Evaluates to a."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Read individual letters when scanning text. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.charAt(3));\n    }\n}"
    },
    "mistakes": [
      "An index equal to length() is out of bounds.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one.",
        "The printed result is a."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.charAt(3). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.charAt(3));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "a"
        ],
        "a": 3,
        "why": "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "a",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression s.charAt(3) evaluates to a."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.charAt(1)",
      "answer": "System.out.println(s.charAt(1));"
    },
    "recap": [
      "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one.",
      "An index equal to length() is out of bounds."
    ],
    "mastery": [
      "I can explain charAt().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l7": {
    "objectives": [
      "Explain equals() in Java SE 8",
      "Predict the result of s.equals(\"Java\")",
      "Write and test a related Java expression"
    ],
    "intro": "equals compares String contents exactly, including case. It returns a boolean.",
    "why": "Compare passwords or identifiers by content rather than reference identity.",
    "syntax": "String s = new String(\"Java\");\nSystem.out.println(s.equals(\"Java\"));",
    "breakdown": [
      [
        "String s = new String(\"Java\");",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.equals(\"Java\")",
        "equals compares String contents exactly, including case. It returns a boolean."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(s.equals(\"Java\"));\n    }\n}",
    "output": "true",
    "lines": [
      [
        "String s = new String(\"Java\");",
        "Declares or prepares the variable used below."
      ],
      [
        "s.equals(\"Java\")",
        "Evaluates to true."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Compare passwords or identifiers by content rather than reference identity. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(s.equals(\"java\"));\n    }\n}"
    },
    "mistakes": [
      "== compares reference identity, not text content.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "equals compares String contents exactly, including case. It returns a boolean.",
        "The printed result is true."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.equals(\"java\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(s.equals(\"java\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "No output",
          "true",
          "Compile error"
        ],
        "a": 2,
        "why": "equals compares String contents exactly, including case. It returns a boolean."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "false"
        ],
        "a": 3,
        "why": "The expression s.equals(\"java\") evaluates to false."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "equals compares String contents exactly, including case. It returns a boolean.",
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1."
        ],
        "a": 0,
        "why": "equals compares String contents exactly, including case. It returns a boolean."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.equals(\"Java\")",
      "answer": "System.out.println(s.equals(\"Java\"));"
    },
    "recap": [
      "equals compares String contents exactly, including case. It returns a boolean.",
      "== compares reference identity, not text content."
    ],
    "mastery": [
      "I can explain equals().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l8": {
    "objectives": [
      "Explain equalsIgnoreCase() in Java SE 8",
      "Predict the result of s.equalsIgnoreCase(\"yes\")",
      "Write and test a related Java expression"
    ],
    "intro": "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules.",
    "why": "Accept simple commands regardless of capitalization.",
    "syntax": "String s = \"YES\";\nSystem.out.println(s.equalsIgnoreCase(\"yes\"));",
    "breakdown": [
      [
        "String s = \"YES\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.equalsIgnoreCase(\"yes\")",
        "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"YES\";\n        System.out.println(s.equalsIgnoreCase(\"yes\"));\n    }\n}",
    "output": "true",
    "lines": [
      [
        "String s = \"YES\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.equalsIgnoreCase(\"yes\")",
        "Evaluates to true."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Accept simple commands regardless of capitalization. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"YES\";\n        System.out.println(s.equalsIgnoreCase(\"no\"));\n    }\n}"
    },
    "mistakes": [
      "It does not remove spaces or perform locale-specific collation.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules.",
        "The printed result is true."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.equalsIgnoreCase(\"no\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"YES\";\n        System.out.println(s.equalsIgnoreCase(\"no\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "No output",
          "true",
          "Compile error",
          "null"
        ],
        "a": 1,
        "why": "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "No output",
          "An exception",
          "false",
          "Compile error"
        ],
        "a": 2,
        "why": "The expression s.equalsIgnoreCase(\"no\") evaluates to false."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules."
        ],
        "a": 3,
        "why": "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.equalsIgnoreCase(\"yes\")",
      "answer": "System.out.println(s.equalsIgnoreCase(\"yes\"));"
    },
    "recap": [
      "equalsIgnoreCase compares text without distinguishing letter case, using Java character case rules.",
      "It does not remove spaces or perform locale-specific collation."
    ],
    "mastery": [
      "I can explain equalsIgnoreCase().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l9": {
    "objectives": [
      "Explain compareTo() in Java SE 8",
      "Predict the result of s.compareTo(\"banana\")",
      "Write and test a related Java expression"
    ],
    "intro": "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after.",
    "why": "Order identifiers and simple text lists.",
    "syntax": "String s = \"apple\";\nSystem.out.println(s.compareTo(\"banana\"));",
    "breakdown": [
      [
        "String s = \"apple\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.compareTo(\"banana\")",
        "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"apple\";\n        System.out.println(s.compareTo(\"banana\"));\n    }\n}",
    "output": "-1",
    "lines": [
      [
        "String s = \"apple\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.compareTo(\"banana\")",
        "Evaluates to -1."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Order identifiers and simple text lists. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"apple\";\n        System.out.println(s.compareTo(\"apple\"));\n    }\n}"
    },
    "mistakes": [
      "Do not assume every negative result is exactly -1.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after.",
        "The printed result is -1."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.compareTo(\"apple\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"apple\";\n        System.out.println(s.compareTo(\"apple\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "-1",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "0",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression s.compareTo(\"apple\") evaluates to 0."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after.",
          "Always assume every negative result is exactly -1."
        ],
        "a": 2,
        "why": "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.compareTo(\"banana\")",
      "answer": "System.out.println(s.compareTo(\"banana\"));"
    },
    "recap": [
      "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after.",
      "Do not assume every negative result is exactly -1."
    ],
    "mastery": [
      "I can explain compareTo().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l10": {
    "objectives": [
      "Explain concat() in Java SE 8",
      "Predict the result of s.concat(\" SE 8\")",
      "Write and test a related Java expression"
    ],
    "intro": "concat joins another String to the end and returns the result.",
    "why": "Combine labels and text fragments.",
    "syntax": "String s = \"Java\";\nSystem.out.println(s.concat(\" SE 8\"));",
    "breakdown": [
      [
        "String s = \"Java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.concat(\" SE 8\")",
        "concat joins another String to the end and returns the result."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.concat(\" SE 8\"));\n    }\n}",
    "output": "Java SE 8",
    "lines": [
      [
        "String s = \"Java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.concat(\" SE 8\")",
        "Evaluates to Java SE 8."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Combine labels and text fragments. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.concat(\"!\"));\n    }\n}"
    },
    "mistakes": [
      "concat requires a String argument, not an int.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "concat joins another String to the end and returns the result.",
        "The printed result is Java SE 8."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.concat(\"!\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.concat(\"!\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "Java SE 8"
        ],
        "a": 3,
        "why": "concat joins another String to the end and returns the result."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Java!",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression s.concat(\"!\") evaluates to Java!."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "concat joins another String to the end and returns the result.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "concat joins another String to the end and returns the result."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.concat(\" SE 8\")",
      "answer": "System.out.println(s.concat(\" SE 8\"));"
    },
    "recap": [
      "concat joins another String to the end and returns the result.",
      "concat requires a String argument, not an int."
    ],
    "mastery": [
      "I can explain concat().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l11": {
    "objectives": [
      "Explain contains() in Java SE 8",
      "Predict the result of s.contains(\"Academy\")",
      "Write and test a related Java expression"
    ],
    "intro": "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive.",
    "why": "Filter text for keywords.",
    "syntax": "String s = \"Java Academy\";\nSystem.out.println(s.contains(\"Academy\"));",
    "breakdown": [
      [
        "String s = \"Java Academy\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.contains(\"Academy\")",
        "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java Academy\";\n        System.out.println(s.contains(\"Academy\"));\n    }\n}",
    "output": "true",
    "lines": [
      [
        "String s = \"Java Academy\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.contains(\"Academy\")",
        "Evaluates to true."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Filter text for keywords. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java Academy\";\n        System.out.println(s.contains(\"java\"));\n    }\n}"
    },
    "mistakes": [
      "contains does not return an index.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive.",
        "The printed result is true."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.contains(\"java\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java Academy\";\n        System.out.println(s.contains(\"java\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "No output",
          "true",
          "Compile error"
        ],
        "a": 2,
        "why": "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "false"
        ],
        "a": 3,
        "why": "The expression s.contains(\"java\") evaluates to false."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive.",
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1."
        ],
        "a": 0,
        "why": "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.contains(\"Academy\")",
      "answer": "System.out.println(s.contains(\"Academy\"));"
    },
    "recap": [
      "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive.",
      "contains does not return an index."
    ],
    "mastery": [
      "I can explain contains().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l12": {
    "objectives": [
      "Explain indexOf() in Java SE 8",
      "Predict the result of s.indexOf(\"na\")",
      "Write and test a related Java expression"
    ],
    "intro": "indexOf returns the first matching index, or -1 when no match exists.",
    "why": "Locate separators in text records.",
    "syntax": "String s = \"banana\";\nSystem.out.println(s.indexOf(\"na\"));",
    "breakdown": [
      [
        "String s = \"banana\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.indexOf(\"na\")",
        "indexOf returns the first matching index, or -1 when no match exists."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"banana\";\n        System.out.println(s.indexOf(\"na\"));\n    }\n}",
    "output": "2",
    "lines": [
      [
        "String s = \"banana\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.indexOf(\"na\")",
        "Evaluates to 2."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Locate separators in text records. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"banana\";\n        System.out.println(s.indexOf(\"z\"));\n    }\n}"
    },
    "mistakes": [
      "Zero is a valid match position, not a failure.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "indexOf returns the first matching index, or -1 when no match exists.",
        "The printed result is 2."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.indexOf(\"z\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"banana\";\n        System.out.println(s.indexOf(\"z\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "No output",
          "2",
          "Compile error",
          "null"
        ],
        "a": 1,
        "why": "indexOf returns the first matching index, or -1 when no match exists."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "No output",
          "An exception",
          "-1",
          "Compile error"
        ],
        "a": 2,
        "why": "The expression s.indexOf(\"z\") evaluates to -1."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "indexOf returns the first matching index, or -1 when no match exists."
        ],
        "a": 3,
        "why": "indexOf returns the first matching index, or -1 when no match exists."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.indexOf(\"na\")",
      "answer": "System.out.println(s.indexOf(\"na\"));"
    },
    "recap": [
      "indexOf returns the first matching index, or -1 when no match exists.",
      "Zero is a valid match position, not a failure."
    ],
    "mastery": [
      "I can explain indexOf().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l13": {
    "objectives": [
      "Explain substring() in Java SE 8",
      "Predict the result of s.substring(0, 4)",
      "Write and test a related Java expression"
    ],
    "intro": "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end.",
    "why": "Extract a code or part of a record.",
    "syntax": "String s = \"JAVA-08\";\nSystem.out.println(s.substring(0, 4));",
    "breakdown": [
      [
        "String s = \"JAVA-08\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.substring(0, 4)",
        "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA-08\";\n        System.out.println(s.substring(0, 4));\n    }\n}",
    "output": "JAVA",
    "lines": [
      [
        "String s = \"JAVA-08\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.substring(0, 4)",
        "Evaluates to JAVA."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Extract a code or part of a record. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA-08\";\n        System.out.println(s.substring(5));\n    }\n}"
    },
    "mistakes": [
      "The end index is excluded and may equal length().",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end.",
        "The printed result is JAVA."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.substring(5). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA-08\";\n        System.out.println(s.substring(5));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "JAVA",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "08",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression s.substring(5) evaluates to 08."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end.",
          "The operation always changes the original String."
        ],
        "a": 2,
        "why": "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.substring(0, 4)",
      "answer": "System.out.println(s.substring(0, 4));"
    },
    "recap": [
      "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end.",
      "The end index is excluded and may equal length()."
    ],
    "mastery": [
      "I can explain substring().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l14": {
    "objectives": [
      "Explain replace() in Java SE 8",
      "Predict the result of s.replace(\"b\", \"x\")",
      "Write and test a related Java expression"
    ],
    "intro": "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression.",
    "why": "Clean separators or correct repeated text.",
    "syntax": "String s = \"a-b-b\";\nSystem.out.println(s.replace(\"b\", \"x\"));",
    "breakdown": [
      [
        "String s = \"a-b-b\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.replace(\"b\", \"x\")",
        "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"a-b-b\";\n        System.out.println(s.replace(\"b\", \"x\"));\n    }\n}",
    "output": "a-x-x",
    "lines": [
      [
        "String s = \"a-b-b\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.replace(\"b\", \"x\")",
        "Evaluates to a-x-x."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Clean separators or correct repeated text. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"a-b-b\";\n        System.out.println(s.replace('-', '_'));\n    }\n}"
    },
    "mistakes": [
      "The original String remains unchanged.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression.",
        "The printed result is a-x-x."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.replace('-', '_'). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"a-b-b\";\n        System.out.println(s.replace('-', '_'));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "a-x-x"
        ],
        "a": 3,
        "why": "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "a_b_b",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression s.replace('-', '_') evaluates to a_b_b."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.replace(\"b\", \"x\")",
      "answer": "System.out.println(s.replace(\"b\", \"x\"));"
    },
    "recap": [
      "replace returns text with all literal matching characters or sequences replaced. Unlike replaceAll, it does not interpret a regular expression.",
      "The original String remains unchanged."
    ],
    "mastery": [
      "I can explain replace().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l15": {
    "objectives": [
      "Explain trim() in Java SE 8",
      "Predict the result of s.trim()",
      "Write and test a related Java expression"
    ],
    "intro": "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces.",
    "why": "Clean ordinary whitespace from user input.",
    "syntax": "String s = \"  Java SE 8  \";\nSystem.out.println(s.trim());",
    "breakdown": [
      [
        "String s = \"  Java SE 8  \";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.trim()",
        "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"  Java SE 8  \";\n        System.out.println(s.trim());\n    }\n}",
    "output": "Java SE 8",
    "lines": [
      [
        "String s = \"  Java SE 8  \";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.trim()",
        "Evaluates to Java SE 8."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Clean ordinary whitespace from user input. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"  Java SE 8  \";\n        System.out.println(s.trim().length());\n    }\n}"
    },
    "mistakes": [
      "trim is not a universal Unicode whitespace remover.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces.",
        "The printed result is Java SE 8."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.trim().length(). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"  Java SE 8  \";\n        System.out.println(s.trim().length());\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "No output",
          "Java SE 8",
          "Compile error"
        ],
        "a": 2,
        "why": "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "9"
        ],
        "a": 3,
        "why": "The expression s.trim().length() evaluates to 9."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces.",
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1."
        ],
        "a": 0,
        "why": "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.trim()",
      "answer": "System.out.println(s.trim());"
    },
    "recap": [
      "In Java 8 trim removes leading and trailing characters whose values are at most U+0020. It does not remove internal spaces.",
      "trim is not a universal Unicode whitespace remover."
    ],
    "mastery": [
      "I can explain trim().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l16": {
    "objectives": [
      "Explain toUpperCase() in Java SE 8",
      "Predict the result of s.toUpperCase(java.util.Locale.ROOT)",
      "Write and test a related Java expression"
    ],
    "intro": "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers.",
    "why": "Normalize codes for consistent display.",
    "syntax": "String s = \"java\";\nSystem.out.println(s.toUpperCase(java.util.Locale.ROOT));",
    "breakdown": [
      [
        "String s = \"java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.toUpperCase(java.util.Locale.ROOT)",
        "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        System.out.println(s.toUpperCase(java.util.Locale.ROOT));\n    }\n}",
    "output": "JAVA",
    "lines": [
      [
        "String s = \"java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.toUpperCase(java.util.Locale.ROOT)",
        "Evaluates to JAVA."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Normalize codes for consistent display. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        System.out.println(\"abc\".toUpperCase(java.util.Locale.ROOT));\n    }\n}"
    },
    "mistakes": [
      "Remember to use the returned value.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers.",
        "The printed result is JAVA."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print \"abc\".toUpperCase(java.util.Locale.ROOT). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"java\";\n        System.out.println(\"abc\".toUpperCase(java.util.Locale.ROOT));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "No output",
          "JAVA",
          "Compile error",
          "null"
        ],
        "a": 1,
        "why": "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "No output",
          "An exception",
          "ABC",
          "Compile error"
        ],
        "a": 2,
        "why": "The expression \"abc\".toUpperCase(java.util.Locale.ROOT) evaluates to ABC."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers."
        ],
        "a": 3,
        "why": "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.toUpperCase(java.util.Locale.ROOT)",
      "answer": "System.out.println(s.toUpperCase(java.util.Locale.ROOT));"
    },
    "recap": [
      "toUpperCase returns an uppercase String. Locale.ROOT gives predictable locale-independent casing for identifiers.",
      "Remember to use the returned value."
    ],
    "mastery": [
      "I can explain toUpperCase().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l17": {
    "objectives": [
      "Explain toLowerCase() in Java SE 8",
      "Predict the result of s.toLowerCase(java.util.Locale.ROOT)",
      "Write and test a related Java expression"
    ],
    "intro": "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale.",
    "why": "Normalize simple search terms and codes.",
    "syntax": "String s = \"JAVA\";\nSystem.out.println(s.toLowerCase(java.util.Locale.ROOT));",
    "breakdown": [
      [
        "String s = \"JAVA\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.toLowerCase(java.util.Locale.ROOT)",
        "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA\";\n        System.out.println(s.toLowerCase(java.util.Locale.ROOT));\n    }\n}",
    "output": "java",
    "lines": [
      [
        "String s = \"JAVA\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.toLowerCase(java.util.Locale.ROOT)",
        "Evaluates to java."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Normalize simple search terms and codes. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA\";\n        System.out.println(\"ABC\".toLowerCase(java.util.Locale.ROOT));\n    }\n}"
    },
    "mistakes": [
      "Case conversion can change text length for some Unicode inputs.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale.",
        "The printed result is java."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print \"ABC\".toLowerCase(java.util.Locale.ROOT). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"JAVA\";\n        System.out.println(\"ABC\".toLowerCase(java.util.Locale.ROOT));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "java",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "abc",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression \"ABC\".toLowerCase(java.util.Locale.ROOT) evaluates to abc."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale.",
          "The operation always changes the original String."
        ],
        "a": 2,
        "why": "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.toLowerCase(java.util.Locale.ROOT)",
      "answer": "System.out.println(s.toLowerCase(java.util.Locale.ROOT));"
    },
    "recap": [
      "toLowerCase returns a lowercase String. Locale.ROOT avoids dependence on the computer default locale.",
      "Case conversion can change text length for some Unicode inputs."
    ],
    "mastery": [
      "I can explain toLowerCase().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l18": {
    "objectives": [
      "Explain startsWith() in Java SE 8",
      "Predict the result of s.startsWith(\"ST-\")",
      "Write and test a related Java expression"
    ],
    "intro": "startsWith checks whether text begins with a specified prefix. It returns a boolean.",
    "why": "Recognize record prefixes.",
    "syntax": "String s = \"ST-101\";\nSystem.out.println(s.startsWith(\"ST-\"));",
    "breakdown": [
      [
        "String s = \"ST-101\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.startsWith(\"ST-\")",
        "startsWith checks whether text begins with a specified prefix. It returns a boolean."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ST-101\";\n        System.out.println(s.startsWith(\"ST-\"));\n    }\n}",
    "output": "true",
    "lines": [
      [
        "String s = \"ST-101\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.startsWith(\"ST-\")",
        "Evaluates to true."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Recognize record prefixes. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ST-101\";\n        System.out.println(s.startsWith(\"101\"));\n    }\n}"
    },
    "mistakes": [
      "It is case-sensitive and does not search the entire string.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "startsWith checks whether text begins with a specified prefix. It returns a boolean.",
        "The printed result is true."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.startsWith(\"101\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ST-101\";\n        System.out.println(s.startsWith(\"101\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "true"
        ],
        "a": 3,
        "why": "startsWith checks whether text begins with a specified prefix. It returns a boolean."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "false",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression s.startsWith(\"101\") evaluates to false."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "startsWith checks whether text begins with a specified prefix. It returns a boolean.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "startsWith checks whether text begins with a specified prefix. It returns a boolean."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.startsWith(\"ST-\")",
      "answer": "System.out.println(s.startsWith(\"ST-\"));"
    },
    "recap": [
      "startsWith checks whether text begins with a specified prefix. It returns a boolean.",
      "It is case-sensitive and does not search the entire string."
    ],
    "mastery": [
      "I can explain startsWith().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l19": {
    "objectives": [
      "Explain endsWith() in Java SE 8",
      "Predict the result of s.endsWith(\".java\")",
      "Write and test a related Java expression"
    ],
    "intro": "endsWith checks whether text finishes with a specified suffix.",
    "why": "Check filename suffixes (not actual file contents).",
    "syntax": "String s = \"Main.java\";\nSystem.out.println(s.endsWith(\".java\"));",
    "breakdown": [
      [
        "String s = \"Main.java\";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.endsWith(\".java\")",
        "endsWith checks whether text finishes with a specified suffix."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Main.java\";\n        System.out.println(s.endsWith(\".java\"));\n    }\n}",
    "output": "true",
    "lines": [
      [
        "String s = \"Main.java\";",
        "Declares or prepares the variable used below."
      ],
      [
        "s.endsWith(\".java\")",
        "Evaluates to true."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Check filename suffixes (not actual file contents). Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Main.java\";\n        System.out.println(s.endsWith(\".class\"));\n    }\n}"
    },
    "mistakes": [
      "A suffix alone does not prove a file format.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "endsWith checks whether text finishes with a specified suffix.",
        "The printed result is true."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.endsWith(\".class\"). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Main.java\";\n        System.out.println(s.endsWith(\".class\"));\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "null",
          "No output",
          "true",
          "Compile error"
        ],
        "a": 2,
        "why": "endsWith checks whether text finishes with a specified suffix."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "false"
        ],
        "a": 3,
        "why": "The expression s.endsWith(\".class\") evaluates to false."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "endsWith checks whether text finishes with a specified suffix.",
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1."
        ],
        "a": 0,
        "why": "endsWith checks whether text finishes with a specified suffix."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.endsWith(\".java\")",
      "answer": "System.out.println(s.endsWith(\".java\"));"
    },
    "recap": [
      "endsWith checks whether text finishes with a specified suffix.",
      "A suffix alone does not prove a file format."
    ],
    "mastery": [
      "I can explain endsWith().",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l20": {
    "objectives": [
      "Explain String Concatenation in Java SE 8",
      "Predict the result of s + (2 + 3)",
      "Write and test a related Java expression"
    ],
    "intro": "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping.",
    "why": "Build readable messages containing numbers.",
    "syntax": "String s = \"Total: \";\nSystem.out.println(s + (2 + 3));",
    "breakdown": [
      [
        "String s = \"Total: \";",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s + (2 + 3)",
        "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Total: \";\n        System.out.println(s + (2 + 3));\n    }\n}",
    "output": "Total: 5",
    "lines": [
      [
        "String s = \"Total: \";",
        "Declares or prepares the variable used below."
      ],
      [
        "s + (2 + 3)",
        "Evaluates to Total: 5."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Build readable messages containing numbers. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Total: \";\n        System.out.println(s + 2 + 3);\n    }\n}"
    },
    "mistakes": [
      "Use parentheses when arithmetic should happen before concatenation.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping.",
        "The printed result is Total: 5."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s + 2 + 3. Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Total: \";\n        System.out.println(s + 2 + 3);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "No output",
          "Total: 5",
          "Compile error",
          "null"
        ],
        "a": 1,
        "why": "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "No output",
          "An exception",
          "Total: 23",
          "Compile error"
        ],
        "a": 2,
        "why": "The expression s + 2 + 3 evaluates to Total: 23."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "The operation always changes the original String.",
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping."
        ],
        "a": 3,
        "why": "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s + (2 + 3)",
      "answer": "System.out.println(s + (2 + 3));"
    },
    "recap": [
      "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping.",
      "Use parentheses when arithmetic should happen before concatenation."
    ],
    "mastery": [
      "I can explain String Concatenation.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l21": {
    "objectives": [
      "Explain StringBuilder in Java SE 8",
      "Predict the result of s.append(\" 8\").toString()",
      "Write and test a related Java expression"
    ],
    "intro": "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized.",
    "why": "Build text efficiently through repeated changes in one thread.",
    "syntax": "StringBuilder s = new StringBuilder(\"Java\");\nSystem.out.println(s.append(\" 8\").toString());",
    "breakdown": [
      [
        "StringBuilder s = new StringBuilder(\"Java\");",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.append(\" 8\").toString()",
        "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        StringBuilder s = new StringBuilder(\"Java\");\n        System.out.println(s.append(\" 8\").toString());\n    }\n}",
    "output": "Java 8",
    "lines": [
      [
        "StringBuilder s = new StringBuilder(\"Java\");",
        "Declares or prepares the variable used below."
      ],
      [
        "s.append(\" 8\").toString()",
        "Evaluates to Java 8."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Build text efficiently through repeated changes in one thread. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        StringBuilder s = new StringBuilder(\"Java\");\n        System.out.println(s.reverse().toString());\n    }\n}"
    },
    "mistakes": [
      "Unlike String, append changes the builder itself.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized.",
        "The printed result is Java 8."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.reverse().toString(). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        StringBuilder s = new StringBuilder(\"Java\");\n        System.out.println(s.reverse().toString());\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Java 8",
          "Compile error",
          "null",
          "No output"
        ],
        "a": 0,
        "why": "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "An exception",
          "avaJ",
          "Compile error",
          "No output"
        ],
        "a": 1,
        "why": "The expression s.reverse().toString() evaluates to avaJ."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "All String operations return int.",
          "Java String indexes always start at 1.",
          "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized.",
          "The operation always changes the original String."
        ],
        "a": 2,
        "why": "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.append(\" 8\").toString()",
      "answer": "System.out.println(s.append(\" 8\").toString());"
    },
    "recap": [
      "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized.",
      "Unlike String, append changes the builder itself."
    ],
    "mastery": [
      "I can explain StringBuilder.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  },
  "m6-l22": {
    "objectives": [
      "Explain StringBuffer in Java SE 8",
      "Predict the result of s.append(\" 8\").toString()",
      "Write and test a related Java expression"
    ],
    "intro": "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination.",
    "why": "Use when a shared mutable buffer needs synchronized individual operations.",
    "syntax": "StringBuffer s = new StringBuffer(\"Java\");\nSystem.out.println(s.append(\" 8\").toString());",
    "breakdown": [
      [
        "StringBuffer s = new StringBuffer(\"Java\");",
        "Prepare the text or mutable text object used in the example."
      ],
      [
        "s.append(\" 8\").toString()",
        "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination."
      ],
      [
        "System.out.println(...)",
        "Prints the expression result followed by a newline."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        StringBuffer s = new StringBuffer(\"Java\");\n        System.out.println(s.append(\" 8\").toString());\n    }\n}",
    "output": "Java 8",
    "lines": [
      [
        "StringBuffer s = new StringBuffer(\"Java\");",
        "Declares or prepares the variable used below."
      ],
      [
        "s.append(\" 8\").toString()",
        "Evaluates to Java 8."
      ],
      [
        "main",
        "The entry point runs these statements in order."
      ]
    ],
    "practical": {
      "text": "Use when a shared mutable buffer needs synchronized individual operations. Here is a second independent example.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        StringBuffer s = new StringBuffer(\"Java\");\n        System.out.println(s.reverse().toString());\n    }\n}"
    },
    "mistakes": [
      "Synchronization does not make every multi-step sequence atomic.",
      "Calling an instance method on a null reference causes NullPointerException."
    ],
    "guided": {
      "task": "Predict the output of the basic example before running it in your IDE.",
      "hints": [
        "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination.",
        "The printed result is Java 8."
      ]
    },
    "independent": {
      "task": "Write a fresh Java program using the same setup and print s.reverse().toString(). Predict its output before running.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        StringBuffer s = new StringBuffer(\"Java\");\n        System.out.println(s.reverse().toString());\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does the basic example print?",
        "o": [
          "Compile error",
          "null",
          "No output",
          "Java 8"
        ],
        "a": 3,
        "why": "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination."
      },
      {
        "q": "What does the second example print?",
        "o": [
          "avaJ",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "The expression s.reverse().toString() evaluates to avaJ."
      },
      {
        "q": "Which statement is correct?",
        "o": [
          "Java String indexes always start at 1.",
          "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination.",
          "The operation always changes the original String.",
          "All String operations return int."
        ],
        "a": 1,
        "why": "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination."
      }
    ],
    "drill": {
      "prompt": "Write the print statement for this expression from memory: s.append(\" 8\").toString()",
      "answer": "System.out.println(s.append(\" 8\").toString());"
    },
    "recap": [
      "StringBuffer is a mutable character sequence with synchronized methods. Multiple operations together may still require coordination.",
      "Synchronization does not make every multi-step sequence atomic."
    ],
    "mastery": [
      "I can explain StringBuffer.",
      "I can predict both examples.",
      "I can write the expression without copying."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[6] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Count characters",
      "task": "Print the length of Java Academy.",
      "hint": "Use length().",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java Academy\";\n        System.out.println(s.length());\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Compare two strings",
      "task": "Compare Java and JAVA ignoring case.",
      "hint": "Use equalsIgnoreCase().",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.equalsIgnoreCase(\"JAVA\"));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Extract substring",
      "task": "Extract 101 from ST-101.",
      "hint": "Start at index 3.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ST-101\";\n        System.out.println(s.substring(3));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Clean input",
      "task": "Remove outer spaces and uppercase the result.",
      "hint": "Chain trim and toUpperCase.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"  java  \";\n        System.out.println(s.trim().toUpperCase(java.util.Locale.ROOT));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Find a separator",
      "task": "Find the first colon in ID:42.",
      "hint": "Use indexOf.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ID:42\";\n        System.out.println(s.indexOf(':'));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Reverse a string",
      "task": "Reverse academy using a loop.",
      "hint": "Start at length minus one.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"academy\";\n        StringBuilder b = new StringBuilder();\n        for (int i = s.length() - 1; i >= 0; i--) b.append(s.charAt(i));\n        System.out.println(b);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Count vowels and consonants",
      "task": "Count ASCII vowels and consonants in Java 8. Ignore nonletters.",
      "hint": "Normalize case and test each char.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Java 8\".toLowerCase(java.util.Locale.ROOT);\n        int v = 0, c = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (ch >= 'a' && ch <= 'z') {\n                if (\"aeiou\".indexOf(ch) >= 0) v++; else c++;\n            }\n        }\n        System.out.println(v + \" \" + c);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Palindrome",
      "task": "Check whether level is a palindrome.",
      "hint": "Compare with reversed text.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"level\";\n        System.out.println(s.equals(new StringBuilder(s).reverse().toString()));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Word counting",
      "task": "Count whitespace-separated words, including handling blank input.",
      "hint": "Trim, check empty, then split.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"  Java   is fun  \".trim();\n        System.out.println(s.isEmpty() ? 0 : s.split(\"\\\\s+\").length);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Sort comparison",
      "task": "Print whether apple comes before banana.",
      "hint": "Check compareTo result against zero.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"apple\";\n        System.out.println(s.compareTo(\"banana\") < 0);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Normalized palindrome",
      "task": "Ignore ASCII punctuation and case in Never odd or even.",
      "hint": "Build only letters, then reverse.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"Never odd or even\".toLowerCase(java.util.Locale.ROOT);\n        StringBuilder b = new StringBuilder();\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (ch >= 'a' && ch <= 'z') b.append(ch);\n        }\n        String clean = b.toString();\n        System.out.println(clean.equals(b.reverse().toString()));\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Parse student record",
      "task": "Parse ST-101:Ana and reject a missing or empty field.",
      "hint": "Locate colon and check bounds.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String s = \"ST-101:Ana\";\n        int pos = s.indexOf(':');\n        if (pos <= 0 || pos == s.length() - 1) System.out.println(\"Invalid\");\n        else {\n            System.out.println(s.substring(0, pos));\n            System.out.println(s.substring(pos + 1));\n        }\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Build report",
      "task": "Join three student names with commas without a trailing comma.",
      "hint": "Append separator only after the first item.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        String[] names = {\"Ana\", \"Ben\", \"Cara\"};\n        StringBuilder b = new StringBuilder();\n        for (int i = 0; i < names.length; i++) {\n            if (i > 0) b.append(\", \");\n            b.append(names[i]);\n        }\n        System.out.println(b);\n    }\n}"
    }
  ],
  "quiz": [
    {
      "q": "What does the basic example print?",
      "o": [
        "No output",
        "java",
        "Compile error",
        "null"
      ],
      "a": 1,
      "why": "A String cannot be changed after creation. Methods return a result; assigning that result changes the reference, not the original object."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "7",
        "Compile error",
        "null",
        "No output"
      ],
      "a": 0,
      "why": "length() returns the number of UTF-16 code units, including spaces. Some Unicode characters occupy two units."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "Compile error",
        "null",
        "No output",
        "a"
      ],
      "a": 3,
      "why": "charAt(index) returns the char at a zero-based index. Valid indexes run from zero to length() minus one."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "null",
        "No output",
        "true",
        "Compile error"
      ],
      "a": 2,
      "why": "equals compares String contents exactly, including case. It returns a boolean."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "-1",
        "Compile error",
        "null",
        "No output"
      ],
      "a": 0,
      "why": "compareTo compares strings lexicographically by UTF-16 units. A negative result means before, zero means equal, positive means after."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "null",
        "No output",
        "true",
        "Compile error"
      ],
      "a": 2,
      "why": "contains checks whether a sequence occurs anywhere in the String. It is case-sensitive."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "No output",
        "2",
        "Compile error",
        "null"
      ],
      "a": 1,
      "why": "indexOf returns the first matching index, or -1 when no match exists."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "JAVA",
        "Compile error",
        "null",
        "No output"
      ],
      "a": 0,
      "why": "substring(start, end) extracts text from start inclusive to end exclusive. The one-argument version goes to the end."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "No output",
        "Total: 5",
        "Compile error",
        "null"
      ],
      "a": 1,
      "why": "The + operator joins text when either operand is a String. Evaluation proceeds left to right unless parentheses change grouping."
    },
    {
      "q": "What does the basic example print?",
      "o": [
        "Java 8",
        "Compile error",
        "null",
        "No output"
      ],
      "a": 0,
      "why": "StringBuilder is mutable. append adds text, reverse reverses it, and toString creates a String result. It is not synchronized."
    }
  ],
  "drills": [
    {
      "prompt": "Declare text named name initialized to Ana.",
      "answer": "String name = \"Ana\";"
    },
    {
      "prompt": "Get the length of s.",
      "answer": "s.length()"
    },
    {
      "prompt": "Compare s and t by content.",
      "answer": "s.equals(t)"
    },
    {
      "prompt": "Extract indexes 0 through 2 from s.",
      "answer": "s.substring(0, 3)"
    },
    {
      "prompt": "Create an empty StringBuilder named b.",
      "answer": "StringBuilder b = new StringBuilder();"
    }
  ]
};
