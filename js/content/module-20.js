window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m20-l1": {
    "objectives": [
      "Explain Introduction to Enum",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "An enum defines a fixed set of named values.",
    "why": "Represent a status without arbitrary strings.",
    "syntax": "enum Status { NEW, DONE }",
    "breakdown": [
      [
        "enum Status { NEW, DONE }",
        "An enum defines a fixed set of named values."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        Status s=Status.NEW; System.out.println(s);\n    }\n}\n",
    "output": "NEW",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Status { NEW, DONE }",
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
        "Status s=Status.NEW; System.out.println(s);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: DONE",
      "code": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.name());\n    }\n}\n"
    },
    "mistakes": [
      "An enum is a type, not a String."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "An enum defines a fixed set of named values.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: DONE",
      "solution": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.name());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which type represents fixed named choices?",
        "o": [
          "String",
          "None of these",
          "enum"
        ],
        "a": 2,
        "why": "An enum defines a fixed set of named values."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "NEW",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "DONE",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Enum from memory.",
      "answer": "enum Status { NEW, DONE }"
    },
    "recap": [
      "An enum defines a fixed set of named values.",
      "An enum is a type, not a String."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l2": {
    "objectives": [
      "Explain Declaring Enums",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Declare an enum with the enum keyword and comma-separated constants.",
    "why": "Give choices meaningful names.",
    "syntax": "enum Day { MONDAY, TUESDAY }",
    "breakdown": [
      [
        "enum Day { MONDAY, TUESDAY }",
        "Declare an enum with the enum keyword and comma-separated constants."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Day { MONDAY, TUESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        Day d=Day.MONDAY; System.out.println(d);\n    }\n}\n",
    "output": "MONDAY",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Day { MONDAY, TUESDAY }",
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
        "Day d=Day.MONDAY; System.out.println(d);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: TUESDAY",
      "code": "import java.util.*;\nenum Day { MONDAY, TUESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Day.TUESDAY);\n    }\n}\n"
    },
    "mistakes": [
      "Use commas between constants."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Declare an enum with the enum keyword and comma-separated constants.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: TUESDAY",
      "solution": "import java.util.*;\nenum Day { MONDAY, TUESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Day.TUESDAY);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which keyword declares an enumeration?",
        "o": [
          "None of these",
          "enum",
          "class"
        ],
        "a": 1,
        "why": "Declare an enum with the enum keyword and comma-separated constants."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "MONDAY",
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
          "TUESDAY"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Declaring Enums from memory.",
      "answer": "enum Day { MONDAY, TUESDAY }"
    },
    "recap": [
      "Declare an enum with the enum keyword and comma-separated constants.",
      "Use commas between constants."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l3": {
    "objectives": [
      "Explain Enum Constants",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Each constant is a unique instance of its enum type.",
    "why": "Compare fixed choices safely.",
    "syntax": "Role.ADMIN",
    "breakdown": [
      [
        "Role.ADMIN",
        "Each constant is a unique instance of its enum type."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Role { ADMIN, USER }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.ADMIN == Role.ADMIN);\n    }\n}\n",
    "output": "true",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Role { ADMIN, USER }",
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
        "System.out.println(Role.ADMIN == Role.ADMIN);",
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
      "code": "import java.util.*;\nenum Role { ADMIN, USER }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.ADMIN == Role.USER);\n    }\n}\n"
    },
    "mistakes": [
      "Constants are not integer literals."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Each constant is a unique instance of its enum type.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: false",
      "solution": "import java.util.*;\nenum Role { ADMIN, USER }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.ADMIN == Role.USER);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can two different constants be equal?",
        "o": [
          "No",
          "Yes",
          "None of these"
        ],
        "a": 0,
        "why": "Each constant is a unique instance of its enum type."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "true"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "false",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enum Constants from memory.",
      "answer": "Role.ADMIN"
    },
    "recap": [
      "Each constant is a unique instance of its enum type.",
      "Constants are not integer literals."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l4": {
    "objectives": [
      "Explain Using Enum Values",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Declare variables and parameters using the enum type.",
    "why": "Pass a valid choice to a method.",
    "syntax": "Light light = Light.RED;",
    "breakdown": [
      [
        "Light light = Light.RED;",
        "Declare variables and parameters using the enum type."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Light { RED, GREEN }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.RED; System.out.println(light == Light.RED);\n    }\n}\n",
    "output": "true",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Light { RED, GREEN }",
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
        "Light light=Light.RED; System.out.println(light == Light.RED);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: GREEN",
      "code": "import java.util.*;\nenum Light { RED, GREEN }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.GREEN; System.out.println(light.name());\n    }\n}\n"
    },
    "mistakes": [
      "Do not assign a string directly to an enum variable."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Declare variables and parameters using the enum type.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: GREEN",
      "solution": "import java.util.*;\nenum Light { RED, GREEN }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.GREEN; System.out.println(light.name());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is a valid assignment?",
        "o": [
          "\"RED\"",
          "None of these",
          "Light.RED"
        ],
        "a": 2,
        "why": "Declare variables and parameters using the enum type."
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
          "GREEN",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Using Enum Values from memory.",
      "answer": "Light light = Light.RED;"
    },
    "recap": [
      "Declare variables and parameters using the enum type.",
      "Do not assign a string directly to an enum variable."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l5": {
    "objectives": [
      "Explain values()",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "The compiler supplies values(), returning constants in declaration order.",
    "why": "Visit all available choices.",
    "syntax": "Day.values()",
    "breakdown": [
      [
        "Day.values()",
        "The compiler supplies values(), returning constants in declaration order."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Day { MONDAY, TUESDAY, WEDNESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        for(Day d:Day.values()) System.out.println(d);\n    }\n}\n",
    "output": "MONDAY\nTUESDAY\nWEDNESDAY",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Day { MONDAY, TUESDAY, WEDNESDAY }",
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
        "for(Day d:Day.values()) System.out.println(d);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 3",
      "code": "import java.util.*;\nenum Day { MONDAY, TUESDAY, WEDNESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Day.values().length);\n    }\n}\n"
    },
    "mistakes": [
      "values() returns an array, not a List."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "The compiler supplies values(), returning constants in declaration order.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 3",
      "solution": "import java.util.*;\nenum Day { MONDAY, TUESDAY, WEDNESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Day.values().length);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does values() return?",
        "o": [
          "None of these",
          "An array",
          "A String"
        ],
        "a": 1,
        "why": "The compiler supplies values(), returning constants in declaration order."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "MONDAY\nTUESDAY\nWEDNESDAY",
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
          "3"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for values() from memory.",
      "answer": "Day.values()"
    },
    "recap": [
      "The compiler supplies values(), returning constants in declaration order.",
      "values() returns an array, not a List."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l6": {
    "objectives": [
      "Explain valueOf()",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "valueOf converts an exact constant name to its enum instance.",
    "why": "Convert validated text to a typed status.",
    "syntax": "Status.valueOf(\"DONE\")",
    "breakdown": [
      [
        "Status.valueOf(\"DONE\")",
        "valueOf converts an exact constant name to its enum instance."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.valueOf(\"DONE\"));\n    }\n}\n",
    "output": "DONE",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Status { NEW, DONE }",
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
        "System.out.println(Status.valueOf(\"DONE\"));",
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
      "code": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.valueOf(\"NEW\") == Status.NEW);\n    }\n}\n"
    },
    "mistakes": [
      "Names are case sensitive; unknown names throw IllegalArgumentException."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "valueOf converts an exact constant name to its enum instance.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true",
      "solution": "import java.util.*;\nenum Status { NEW, DONE }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.valueOf(\"NEW\") == Status.NEW);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which name matches DONE?",
        "o": [
          "DONE",
          "done",
          "None of these"
        ],
        "a": 0,
        "why": "valueOf converts an exact constant name to its enum instance."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "DONE"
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
      "prompt": "Write the syntax for valueOf() from memory.",
      "answer": "Status.valueOf(\"DONE\")"
    },
    "recap": [
      "valueOf converts an exact constant name to its enum instance.",
      "Names are case sensitive; unknown names throw IllegalArgumentException."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l7": {
    "objectives": [
      "Explain Enum in Switch Statements",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Java 8 switch accepts enum selectors and unqualified constant labels.",
    "why": "Choose behavior for each traffic light.",
    "syntax": "switch(light) { case RED: break; default: break; }",
    "breakdown": [
      [
        "switch(light) { case RED: break; default: break; }",
        "Java 8 switch accepts enum selectors and unqualified constant labels."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Light { RED, GREEN, YELLOW }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.RED; switch(light){case RED: System.out.println(\"Stop\"); break; default: System.out.println(\"Go\");}\n    }\n}\n",
    "output": "Stop",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Light { RED, GREEN, YELLOW }",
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
        "Light light=Light.RED; switch(light){case RED: System.out.println(\"Stop\"); break; default: System.out.println(\"Go\");}",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Wait",
      "code": "import java.util.*;\nenum Light { RED, GREEN, YELLOW }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.YELLOW; switch(light){case YELLOW: System.out.println(\"Wait\"); break; default: System.out.println(\"Other\");}\n    }\n}\n"
    },
    "mistakes": [
      "Use break to avoid unintended fall-through."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Java 8 switch accepts enum selectors and unqualified constant labels.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Wait",
      "solution": "import java.util.*;\nenum Light { RED, GREEN, YELLOW }\npublic class Example {\n    public static void main(String[] args) {\n        Light light=Light.YELLOW; switch(light){case YELLOW: System.out.println(\"Wait\"); break; default: System.out.println(\"Other\");}\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which case label is valid?",
        "o": [
          "case Light.RED:",
          "None of these",
          "case RED:"
        ],
        "a": 2,
        "why": "Java 8 switch accepts enum selectors and unqualified constant labels."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Stop",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Wait",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enum in Switch Statements from memory.",
      "answer": "switch(light) { case RED: break; default: break; }"
    },
    "recap": [
      "Java 8 switch accepts enum selectors and unqualified constant labels.",
      "Use break to avoid unintended fall-through."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l8": {
    "objectives": [
      "Explain Enum Constructors",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Enum constructors initialize constants and cannot be public or protected.",
    "why": "Attach a code to each status.",
    "syntax": "Status(int code) { this.code = code; }",
    "breakdown": [
      [
        "Status(int code) { this.code = code; }",
        "Enum constructors initialize constants and cannot be public or protected."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Status { NEW(1), DONE(2); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.NEW.code);\n    }\n}\n",
    "output": "1",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Status { NEW(1), DONE(2); final int code; Status(int code){this.code=code;} }",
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
        "System.out.println(Status.NEW.code);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 2",
      "code": "import java.util.*;\nenum Status { NEW(1), DONE(2); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.code);\n    }\n}\n"
    },
    "mistakes": [
      "Never instantiate an enum using new."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Enum constructors initialize constants and cannot be public or protected.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 2",
      "solution": "import java.util.*;\nenum Status { NEW(1), DONE(2); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.code);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Who invokes enum constructors?",
        "o": [
          "None of these",
          "Enum constant initialization",
          "External callers using new"
        ],
        "a": 1,
        "why": "Enum constructors initialize constants and cannot be public or protected."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "1",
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
          "2"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enum Constructors from memory.",
      "answer": "Status(int code) { this.code = code; }"
    },
    "recap": [
      "Enum constructors initialize constants and cannot be public or protected.",
      "Never instantiate an enum using new."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l9": {
    "objectives": [
      "Explain Enum Fields and Methods",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Enums can contain fields and methods after the constant list.",
    "why": "Store stable role codes and behavior.",
    "syntax": "public int getCode() { return code; }",
    "breakdown": [
      [
        "public int getCode() { return code; }",
        "Enums can contain fields and methods after the constant list."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Role { ADMIN(10), USER(20); private final int code; Role(int code){this.code=code;} public int getCode(){return code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.ADMIN.getCode());\n    }\n}\n",
    "output": "10",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Role { ADMIN(10), USER(20); private final int code; Role(int code){this.code=code;} public int getCode(){return code;} }",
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
        "System.out.println(Role.ADMIN.getCode());",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 20",
      "code": "import java.util.*;\nenum Role { ADMIN(10), USER(20); private final int code; Role(int code){this.code=code;} public int getCode(){return code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.USER.getCode());\n    }\n}\n"
    },
    "mistakes": [
      "Use a semicolon after constants before member declarations."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Enums can contain fields and methods after the constant list.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 20",
      "solution": "import java.util.*;\nenum Role { ADMIN(10), USER(20); private final int code; Role(int code){this.code=code;} public int getCode(){return code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.USER.getCode());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can enums have instance methods?",
        "o": [
          "Yes",
          "No",
          "None of these"
        ],
        "a": 0,
        "why": "Enums can contain fields and methods after the constant list."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "10"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "20",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enum Fields and Methods from memory.",
      "answer": "public int getCode() { return code; }"
    },
    "recap": [
      "Enums can contain fields and methods after the constant list.",
      "Use a semicolon after constants before member declarations."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m20-l10": {
    "objectives": [
      "Explain Enum Best Practices",
      "Choose the appropriate enum behavior",
      "Trace and write a Java 8 example"
    ],
    "intro": "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position.",
    "why": "Avoid changing stored meanings when constants are reordered.",
    "syntax": "Status.DONE.ordinal()",
    "breakdown": [
      [
        "Status.DONE.ordinal()",
        "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position."
      ],
      [
        "Enum type",
        "A type with a fixed set of named constants."
      ],
      [
        "Operation",
        "Trace the enum value before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nenum Status { NEW(100), DONE(200); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.ordinal());\n    }\n}\n",
    "output": "1",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "enum Status { NEW(100), DONE(200); final int code; Status(int code){this.code=code;} }",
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
        "System.out.println(Status.DONE.ordinal());",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 200",
      "code": "import java.util.*;\nenum Status { NEW(100), DONE(200); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.code);\n    }\n}\n"
    },
    "mistakes": [
      "Do not persist ordinal as a stable identifier."
    ],
    "guided": {
      "task": "Predict the output, then identify the enum value.",
      "hints": [
        "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 200",
      "solution": "import java.util.*;\nenum Status { NEW(100), DONE(200); final int code; Status(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.DONE.code);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is safer for a stored identifier?",
        "o": [
          "ordinal()",
          "None of these",
          "Explicit stable code"
        ],
        "a": 2,
        "why": "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "1",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "200",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enum Best Practices from memory.",
      "answer": "Status.DONE.ordinal()"
    },
    "recap": [
      "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position.",
      "Do not persist ordinal as a stable identifier."
    ],
    "mastery": [
      "I can explain the enum behavior.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[20] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Day of week",
      "task": "Print Monday. Expected ok: MONDAY",
      "hint": "Use a Day constant.",
      "solution": "import java.util.*;\nenum Day { MONDAY, TUESDAY }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Day.MONDAY);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Order status",
      "task": "Check whether an order is shipped. Expected ok: true",
      "hint": "Compare enum constants.",
      "solution": "import java.util.*;\nenum Order { NEW, SHIPPED }\npublic class Example {\n    public static void main(String[] args) {\n        Order o=Order.SHIPPED; System.out.println(o==Order.SHIPPED);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "User roles",
      "task": "Print all roles. Expected ok: ADMIN / USER",
      "hint": "Use values().",
      "solution": "import java.util.*;\nenum Role { ADMIN, USER }\npublic class Example {\n    public static void main(String[] args) {\n        for(Role r:Role.values()) System.out.println(r);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Parse status",
      "task": "Convert text to a status. Expected ok: CLOSED",
      "hint": "Use valueOf.",
      "solution": "import java.util.*;\nenum Status { OPEN, CLOSED }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Status.valueOf(\"CLOSED\"));\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Ordinal",
      "task": "Print the position of GREEN. Expected ok: 1",
      "hint": "Positions start at zero.",
      "solution": "import java.util.*;\nenum Light { RED, GREEN }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Light.GREEN.ordinal());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Traffic light",
      "task": "Print action for green. Expected ok: Go",
      "hint": "Use switch and break.",
      "solution": "import java.util.*;\nenum Light { RED, GREEN, YELLOW }\npublic class Example {\n    public static void main(String[] args) {\n        switch(Light.GREEN){case GREEN: System.out.println(\"Go\"); break; default: System.out.println(\"Stop\");}\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid construction",
      "task": "Observe why new cannot create an enum. Expected compile: enum classes may not be instantiated",
      "hint": "Use a constant instead.",
      "solution": "import java.util.*;\nenum Role { ADMIN }\npublic class Example {\n    public static void main(String[] args) {\n        Role r=new Role();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Public constructor",
      "task": "Observe forbidden constructor visibility. Expected compile: modifier public not allowed here",
      "hint": "Use private or omit modifier.",
      "solution": "import java.util.*;\nenum Role { ADMIN; public Role(){} }\npublic class Example {\n    public static void main(String[] args) {\n        \n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid name",
      "task": "Observe invalid enum conversion. Expected runtime: IllegalArgumentException",
      "hint": "Use exact names.",
      "solution": "import java.util.*;\nenum Role { ADMIN }\npublic class Example {\n    public static void main(String[] args) {\n        Role.valueOf(\"admin\");\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Null name",
      "task": "Observe null conversion failure. Expected runtime: NullPointerException",
      "hint": "Validate text first.",
      "solution": "import java.util.*;\nenum Role { ADMIN }\npublic class Example {\n    public static void main(String[] args) {\n        Role.valueOf(null);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Stable order codes",
      "task": "Give statuses stable numeric codes. Expected ok: NEW:10 / SHIPPED:20",
      "hint": "Use final field and constructor.",
      "solution": "import java.util.*;\nenum Order { NEW(10), SHIPPED(20); final int code; Order(int code){this.code=code;} }\npublic class Example {\n    public static void main(String[] args) {\n        for(Order o:Order.values()) System.out.println(o+\":\"+o.code);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Role permissions",
      "task": "Implement permission checking. Expected ok: true / false",
      "hint": "Use an enum method.",
      "solution": "import java.util.*;\nenum Role { ADMIN, USER; boolean canEdit(){return this==ADMIN;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Role.ADMIN.canEdit()); System.out.println(Role.USER.canEdit());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Traffic cycle",
      "task": "Implement the next light without relying on ordinal. Expected ok: RED / GREEN / YELLOW / RED",
      "hint": "Use switch in an instance method.",
      "solution": "import java.util.*;\nenum Light { RED, GREEN, YELLOW; Light next(){switch(this){case RED:return GREEN; case GREEN:return YELLOW; default:return RED;}} }\npublic class Example {\n    public static void main(String[] args) {\n        Light l=Light.RED; for(int i=0;i<4;i++){System.out.println(l); l=l.next();}\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "Which type represents fixed named choices?",
      "o": [
        "String",
        "None of these",
        "enum"
      ],
      "a": 2,
      "why": "An enum defines a fixed set of named values."
    },
    {
      "q": "Which keyword declares an enumeration?",
      "o": [
        "None of these",
        "enum",
        "class"
      ],
      "a": 1,
      "why": "Declare an enum with the enum keyword and comma-separated constants."
    },
    {
      "q": "Can two different constants be equal?",
      "o": [
        "No",
        "Yes",
        "None of these"
      ],
      "a": 0,
      "why": "Each constant is a unique instance of its enum type."
    },
    {
      "q": "Which is a valid assignment?",
      "o": [
        "\"RED\"",
        "None of these",
        "Light.RED"
      ],
      "a": 2,
      "why": "Declare variables and parameters using the enum type."
    },
    {
      "q": "What does values() return?",
      "o": [
        "None of these",
        "An array",
        "A String"
      ],
      "a": 1,
      "why": "The compiler supplies values(), returning constants in declaration order."
    },
    {
      "q": "Which name matches DONE?",
      "o": [
        "DONE",
        "done",
        "None of these"
      ],
      "a": 0,
      "why": "valueOf converts an exact constant name to its enum instance."
    },
    {
      "q": "Which case label is valid?",
      "o": [
        "case Light.RED:",
        "None of these",
        "case RED:"
      ],
      "a": 2,
      "why": "Java 8 switch accepts enum selectors and unqualified constant labels."
    },
    {
      "q": "Who invokes enum constructors?",
      "o": [
        "None of these",
        "Enum constant initialization",
        "External callers using new"
      ],
      "a": 1,
      "why": "Enum constructors initialize constants and cannot be public or protected."
    },
    {
      "q": "Can enums have instance methods?",
      "o": [
        "Yes",
        "No",
        "None of these"
      ],
      "a": 0,
      "why": "Enums can contain fields and methods after the constant list."
    },
    {
      "q": "Which is safer for a stored identifier?",
      "o": [
        "ordinal()",
        "None of these",
        "Explicit stable code"
      ],
      "a": 2,
      "why": "Use explicit stable codes rather than ordinal for persisted data. ordinal() is the zero-based declaration position."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for Declaring Enums from memory.",
      "answer": "enum Day { MONDAY, TUESDAY }"
    },
    {
      "prompt": "Write the syntax for values() from memory.",
      "answer": "Day.values()"
    },
    {
      "prompt": "Write the syntax for valueOf() from memory.",
      "answer": "Status.valueOf(\"DONE\")"
    },
    {
      "prompt": "Write the syntax for Enum in Switch Statements from memory.",
      "answer": "switch(light) { case RED: break; default: break; }"
    },
    {
      "prompt": "Write the syntax for Enum Fields and Methods from memory.",
      "answer": "public int getCode() { return code; }"
    }
  ]
};
