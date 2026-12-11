/* Module 7: Math Class — Java SE 8 */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m7-l1": {
    "objectives": [
      "Explain Introduction to Math Class in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed.",
    "why": "Calculate numeric results without implementing mathematical algorithms yourself.",
    "syntax": "Math.max(4, 9)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.max(4, 9)",
        "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.max(4, 9));\n    }\n}",
    "output": "9",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.max(4, 9));",
        "Evaluates the expression and prints the result: 9."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Calculate numeric results without implementing mathematical algorithms yourself. Try this expression: Math.abs(-12). Expected result: 12.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(-12));\n    }\n}"
    },
    "mistakes": [
      "Do not write new Math(); its constructor is private.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.abs(-12) before running it in your IDE.",
      "hints": [
        "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed.",
        "Expected result: 12"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.abs(-12). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(-12));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.max(4, 9).",
        "o": [
          "Compile error",
          "9",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed."
      },
      {
        "q": "Predict the output of Math.abs(-12).",
        "o": [
          "Compile error",
          "No output",
          "12",
          "An exception"
        ],
        "a": 2,
        "why": "Calculate numeric results without implementing mathematical algorithms yourself."
      },
      {
        "q": "Which package contains Math?",
        "o": [
          "java.util",
          "java.io",
          "java.math",
          "java.lang"
        ],
        "a": 3,
        "why": "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Introduction to Math Class (use the same arguments).",
      "answer": "Math.max(4, 9)"
    },
    "recap": [
      "Math is a class in java.lang containing static numeric methods and constants. No import or object is needed.",
      "Do not write new Math(); its constructor is private."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l2": {
    "objectives": [
      "Explain Math.abs() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument.",
    "why": "Measure the difference between a target and an actual reading.",
    "syntax": "Math.abs(-8)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.abs(-8)",
        "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(-8));\n    }\n}",
    "output": "8",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.abs(-8));",
        "Evaluates the expression and prints the result: 8."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Measure the difference between a target and an actual reading. Try this expression: Math.abs(20 - 35). Expected result: 15.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(20 - 35));\n    }\n}"
    },
    "mistakes": [
      "Math.abs(Integer.MIN_VALUE) remains negative because its positive magnitude cannot fit in int.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.abs(20 - 35) before running it in your IDE.",
      "hints": [
        "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument.",
        "Expected result: 15"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.abs(20 - 35). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(20 - 35));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.abs(-8).",
        "o": [
          "Compile error",
          "No output",
          "8",
          "An exception"
        ],
        "a": 2,
        "why": "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument."
      },
      {
        "q": "Predict the output of Math.abs(20 - 35).",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "15"
        ],
        "a": 3,
        "why": "Measure the difference between a target and an actual reading."
      },
      {
        "q": "What is abs(-3)?",
        "o": [
          "3",
          "-3",
          "0",
          "NaN"
        ],
        "a": 0,
        "why": "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.abs() (use the same arguments).",
      "answer": "Math.abs(-8)"
    },
    "recap": [
      "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument.",
      "Math.abs(Integer.MIN_VALUE) remains negative because its positive magnitude cannot fit in int."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l3": {
    "objectives": [
      "Explain Math.max() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "max returns the greater of two numeric arguments. Nest calls to compare more than two values.",
    "why": "Find the highest score or enforce a minimum allowed value.",
    "syntax": "Math.max(12, 7)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.max(12, 7)",
        "max returns the greater of two numeric arguments. Nest calls to compare more than two values."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.max(12, 7));\n    }\n}",
    "output": "12",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.max(12, 7));",
        "Evaluates the expression and prints the result: 12."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Find the highest score or enforce a minimum allowed value. Try this expression: Math.max(0, -5). Expected result: 0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.max(0, -5));\n    }\n}"
    },
    "mistakes": [
      "max accepts two arguments, not an entire array.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.max(0, -5) before running it in your IDE.",
      "hints": [
        "max returns the greater of two numeric arguments. Nest calls to compare more than two values.",
        "Expected result: 0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.max(0, -5). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.max(0, -5));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.max(12, 7).",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "12"
        ],
        "a": 3,
        "why": "max returns the greater of two numeric arguments. Nest calls to compare more than two values."
      },
      {
        "q": "Predict the output of Math.max(0, -5).",
        "o": [
          "0",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "Find the highest score or enforce a minimum allowed value."
      },
      {
        "q": "How many arguments does max take?",
        "o": [
          "1",
          "2",
          "3",
          "Any number"
        ],
        "a": 1,
        "why": "max returns the greater of two numeric arguments. Nest calls to compare more than two values."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.max() (use the same arguments).",
      "answer": "Math.max(12, 7)"
    },
    "recap": [
      "max returns the greater of two numeric arguments. Nest calls to compare more than two values.",
      "max accepts two arguments, not an entire array."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l4": {
    "objectives": [
      "Explain Math.min() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers.",
    "why": "Limit a purchase quantity to the available stock.",
    "syntax": "Math.min(12, 7)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.min(12, 7)",
        "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.min(12, 7));\n    }\n}",
    "output": "7",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.min(12, 7));",
        "Evaluates the expression and prints the result: 7."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Limit a purchase quantity to the available stock. Try this expression: Math.min(15, 10). Expected result: 10.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.min(15, 10));\n    }\n}"
    },
    "mistakes": [
      "Do not confuse min with the smallest absolute magnitude.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.min(15, 10) before running it in your IDE.",
      "hints": [
        "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers.",
        "Expected result: 10"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.min(15, 10). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.min(15, 10));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.min(12, 7).",
        "o": [
          "7",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers."
      },
      {
        "q": "Predict the output of Math.min(15, 10).",
        "o": [
          "Compile error",
          "10",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "Limit a purchase quantity to the available stock."
      },
      {
        "q": "Which value is smaller?",
        "o": [
          "8",
          "0",
          "-8",
          "2"
        ],
        "a": 2,
        "why": "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.min() (use the same arguments).",
      "answer": "Math.min(12, 7)"
    },
    "recap": [
      "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers.",
      "Do not confuse min with the smallest absolute magnitude."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l5": {
    "objectives": [
      "Explain Math.sqrt() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input.",
    "why": "Find the side length of a square from its area.",
    "syntax": "Math.sqrt(81)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.sqrt(81)",
        "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.sqrt(81));\n    }\n}",
    "output": "9.0",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.sqrt(81));",
        "Evaluates the expression and prints the result: 9.0."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Find the side length of a square from its area. Try this expression: Math.sqrt(144). Expected result: 12.0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.sqrt(144));\n    }\n}"
    },
    "mistakes": [
      "A negative input returns NaN, not an exception.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.sqrt(144) before running it in your IDE.",
      "hints": [
        "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input.",
        "Expected result: 12.0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.sqrt(144). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.sqrt(144));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.sqrt(81).",
        "o": [
          "Compile error",
          "9.0",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input."
      },
      {
        "q": "Predict the output of Math.sqrt(144).",
        "o": [
          "Compile error",
          "No output",
          "12.0",
          "An exception"
        ],
        "a": 2,
        "why": "Find the side length of a square from its area."
      },
      {
        "q": "What does sqrt(-1) return?",
        "o": [
          "-1",
          "0",
          "ArithmeticException",
          "NaN"
        ],
        "a": 3,
        "why": "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.sqrt() (use the same arguments).",
      "answer": "Math.sqrt(81)"
    },
    "recap": [
      "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input.",
      "A negative input returns NaN, not an exception."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l6": {
    "objectives": [
      "Explain Math.pow() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal.",
    "why": "Calculate square areas and growth over time.",
    "syntax": "Math.pow(2, 3)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.pow(2, 3)",
        "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(2, 3));\n    }\n}",
    "output": "8.0",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.pow(2, 3));",
        "Evaluates the expression and prints the result: 8.0."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Calculate square areas and growth over time. Try this expression: Math.pow(5, 2). Expected result: 25.0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(5, 2));\n    }\n}"
    },
    "mistakes": [
      "The ^ operator is bitwise XOR, not exponentiation.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.pow(5, 2) before running it in your IDE.",
      "hints": [
        "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal.",
        "Expected result: 25.0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.pow(5, 2). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(5, 2));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.pow(2, 3).",
        "o": [
          "Compile error",
          "No output",
          "8.0",
          "An exception"
        ],
        "a": 2,
        "why": "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal."
      },
      {
        "q": "Predict the output of Math.pow(5, 2).",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "25.0"
        ],
        "a": 3,
        "why": "Calculate square areas and growth over time."
      },
      {
        "q": "Which operator is NOT exponentiation?",
        "o": [
          "^",
          "Math.pow is a method",
          "No operator is shown",
          "All operators are exponentiation"
        ],
        "a": 0,
        "why": "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.pow() (use the same arguments).",
      "answer": "Math.pow(2, 3)"
    },
    "recap": [
      "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal.",
      "The ^ operator is bitwise XOR, not exponentiation."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l7": {
    "objectives": [
      "Explain Math.round() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int.",
    "why": "Round a measured distance to a whole unit.",
    "syntax": "Math.round(4.5)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.round(4.5)",
        "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.round(4.5));\n    }\n}",
    "output": "5",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.round(4.5));",
        "Evaluates the expression and prints the result: 5."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Round a measured distance to a whole unit. Try this expression: Math.round(-2.5). Expected result: -2.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.round(-2.5));\n    }\n}"
    },
    "mistakes": [
      "Do not assume negative halfway values round away from zero.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.round(-2.5) before running it in your IDE.",
      "hints": [
        "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int.",
        "Expected result: -2"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.round(-2.5). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.round(-2.5));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.round(4.5).",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "5"
        ],
        "a": 3,
        "why": "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int."
      },
      {
        "q": "Predict the output of Math.round(-2.5).",
        "o": [
          "-2",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "Round a measured distance to a whole unit."
      },
      {
        "q": "What type does round(2.5) return?",
        "o": [
          "int",
          "long",
          "double",
          "float"
        ],
        "a": 1,
        "why": "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.round() (use the same arguments).",
      "answer": "Math.round(4.5)"
    },
    "recap": [
      "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int.",
      "Do not assume negative halfway values round away from zero."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l8": {
    "objectives": [
      "Explain Math.ceil() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "ceil returns the smallest mathematical integer greater than or equal to the input, as double.",
    "why": "Calculate how many boxes are needed when a partial box still counts.",
    "syntax": "Math.ceil(4.2)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.ceil(4.2)",
        "ceil returns the smallest mathematical integer greater than or equal to the input, as double."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.ceil(4.2));\n    }\n}",
    "output": "5.0",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.ceil(4.2));",
        "Evaluates the expression and prints the result: 5.0."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Calculate how many boxes are needed when a partial box still counts. Try this expression: Math.ceil(23 / 5.0). Expected result: 5.0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.ceil(23 / 5.0));\n    }\n}"
    },
    "mistakes": [
      "Use floating-point division before ceil; integer division loses the fraction.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.ceil(23 / 5.0) before running it in your IDE.",
      "hints": [
        "ceil returns the smallest mathematical integer greater than or equal to the input, as double.",
        "Expected result: 5.0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.ceil(23 / 5.0). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.ceil(23 / 5.0));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.ceil(4.2).",
        "o": [
          "5.0",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "ceil returns the smallest mathematical integer greater than or equal to the input, as double."
      },
      {
        "q": "Predict the output of Math.ceil(23 / 5.0).",
        "o": [
          "Compile error",
          "5.0",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "Calculate how many boxes are needed when a partial box still counts."
      },
      {
        "q": "What is ceil(-2.7)?",
        "o": [
          "-3.0",
          "2.0",
          "-2.0",
          "-2.7"
        ],
        "a": 2,
        "why": "ceil returns the smallest mathematical integer greater than or equal to the input, as double."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.ceil() (use the same arguments).",
      "answer": "Math.ceil(4.2)"
    },
    "recap": [
      "ceil returns the smallest mathematical integer greater than or equal to the input, as double.",
      "Use floating-point division before ceil; integer division loses the fraction."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l9": {
    "objectives": [
      "Explain Math.floor() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "floor returns the greatest mathematical integer less than or equal to the input, as double.",
    "why": "Count how many complete groups fit into a quantity.",
    "syntax": "Math.floor(4.9)",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.floor(4.9)",
        "floor returns the greatest mathematical integer less than or equal to the input, as double."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.floor(4.9));\n    }\n}",
    "output": "4.0",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.floor(4.9));",
        "Evaluates the expression and prints the result: 4.0."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Count how many complete groups fit into a quantity. Try this expression: Math.floor(-2.1). Expected result: -3.0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.floor(-2.1));\n    }\n}"
    },
    "mistakes": [
      "Casting a negative double to int truncates toward zero, unlike floor.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.floor(-2.1) before running it in your IDE.",
      "hints": [
        "floor returns the greatest mathematical integer less than or equal to the input, as double.",
        "Expected result: -3.0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.floor(-2.1). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.floor(-2.1));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.floor(4.9).",
        "o": [
          "Compile error",
          "4.0",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "floor returns the greatest mathematical integer less than or equal to the input, as double."
      },
      {
        "q": "Predict the output of Math.floor(-2.1).",
        "o": [
          "Compile error",
          "No output",
          "-3.0",
          "An exception"
        ],
        "a": 2,
        "why": "Count how many complete groups fit into a quantity."
      },
      {
        "q": "What is floor(-2.7)?",
        "o": [
          "-2.0",
          "3.0",
          "-2.7",
          "-3.0"
        ],
        "a": 3,
        "why": "floor returns the greatest mathematical integer less than or equal to the input, as double."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.floor() (use the same arguments).",
      "answer": "Math.floor(4.9)"
    },
    "recap": [
      "floor returns the greatest mathematical integer less than or equal to the input, as double.",
      "Casting a negative double to int truncates toward zero, unlike floor."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l10": {
    "objectives": [
      "Explain Math.random() in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges.",
    "why": "Simulate dice and choose random practice questions.",
    "syntax": "(int)(Math.random() * 6) + 1",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "(int)(Math.random() * 6) + 1",
        "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println((int)(Math.random() * 6) + 1);\n    }\n}",
    "output": "Any integer from 1 to 6",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println((int)(Math.random() * 6) + 1);",
        "Evaluates the expression and prints the result: Any integer from 1 to 6."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Simulate dice and choose random practice questions. Try this expression: (int)(Math.random() * 10). Expected result: Any integer from 0 to 9.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println((int)(Math.random() * 10));\n    }\n}"
    },
    "mistakes": [
      "Casting Math.random() before multiplication always gives zero. It is not suitable for security tokens.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of (int)(Math.random() * 10) before running it in your IDE.",
      "hints": [
        "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges.",
        "Expected result: Any integer from 0 to 9"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of (int)(Math.random() * 10). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println((int)(Math.random() * 10));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of (int)(Math.random() * 6) + 1.",
        "o": [
          "Compile error",
          "No output",
          "Any integer from 1 to 6",
          "An exception"
        ],
        "a": 2,
        "why": "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges."
      },
      {
        "q": "Predict the output of (int)(Math.random() * 10).",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "Any integer from 0 to 9"
        ],
        "a": 3,
        "why": "Simulate dice and choose random practice questions."
      },
      {
        "q": "Can Math.random() return exactly 1.0?",
        "o": [
          "No",
          "Yes",
          "Only on Windows",
          "Only after casting"
        ],
        "a": 0,
        "why": "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.random() (use the same arguments).",
      "answer": "(int)(Math.random() * 6) + 1"
    },
    "recap": [
      "random returns a pseudorandom double from 0.0 inclusive to 1.0 exclusive. Multiply, cast, then add an offset to generate integer ranges.",
      "Casting Math.random() before multiplication always gives zero. It is not suitable for security tokens."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l11": {
    "objectives": [
      "Explain Math.PI in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "PI is a static final double constant approximating the ratio of a circle circumference to its diameter.",
    "why": "Calculate circle area and circumference.",
    "syntax": "Math.PI",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.PI",
        "PI is a static final double constant approximating the ratio of a circle circumference to its diameter."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.PI);\n    }\n}",
    "output": "3.141592653589793",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.PI);",
        "Evaluates the expression and prints the result: 3.141592653589793."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Calculate circle area and circumference. Try this expression: Math.PI * 4 * 4. Expected result: 50.26548245743669.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.PI * 4 * 4);\n    }\n}"
    },
    "mistakes": [
      "PI is a field, not a method; do not add parentheses.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.PI * 4 * 4 before running it in your IDE.",
      "hints": [
        "PI is a static final double constant approximating the ratio of a circle circumference to its diameter.",
        "Expected result: 50.26548245743669"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.PI * 4 * 4. Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.PI * 4 * 4);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.PI.",
        "o": [
          "Compile error",
          "No output",
          "An exception",
          "3.141592653589793"
        ],
        "a": 3,
        "why": "PI is a static final double constant approximating the ratio of a circle circumference to its diameter."
      },
      {
        "q": "Predict the output of Math.PI * 4 * 4.",
        "o": [
          "50.26548245743669",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "Calculate circle area and circumference."
      },
      {
        "q": "How do you access the circle constant?",
        "o": [
          "Math.PI()",
          "Math.PI",
          "Math.pi",
          "new Math.PI()"
        ],
        "a": 1,
        "why": "PI is a static final double constant approximating the ratio of a circle circumference to its diameter."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.PI (use the same arguments).",
      "answer": "Math.PI"
    },
    "recap": [
      "PI is a static final double constant approximating the ratio of a circle circumference to its diameter.",
      "PI is a field, not a method; do not add parentheses."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  },
  "m7-l12": {
    "objectives": [
      "Explain Math.E in your own words",
      "Predict numeric results and recognize return types",
      "Apply the concept in a Java program"
    ],
    "intro": "E is a static final double constant approximating Euler’s number, the base of natural logarithms.",
    "why": "Model continuous growth using exponential functions.",
    "syntax": "Math.E",
    "breakdown": [
      [
        "Math",
        "Class name; access static members directly."
      ],
      [
        "Math.E",
        "E is a static final double constant approximating Euler’s number, the base of natural logarithms."
      ],
      [
        "System.out.println(...)",
        "Displays the calculated result."
      ]
    ],
    "example": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.E);\n    }\n}",
    "output": "2.718281828459045",
    "lines": [
      [
        "public class Example",
        "Defines the class; save as Example.java."
      ],
      [
        "public static void main(String[] args)",
        "The JVM starts here."
      ],
      [
        "System.out.println(Math.E);",
        "Evaluates the expression and prints the result: 2.718281828459045."
      ],
      [
        "Closing braces",
        "End the method and class."
      ]
    ],
    "practical": {
      "text": "Model continuous growth using exponential functions. Try this expression: Math.exp(0). Expected result: 1.0.",
      "code": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.exp(0));\n    }\n}"
    },
    "mistakes": [
      "E is a field, not a method. Math.exp(x) computes e raised to x.",
      "Use the exact capitalization of Math and its member names."
    ],
    "guided": {
      "task": "Predict the result of Math.exp(0) before running it in your IDE.",
      "hints": [
        "E is a static final double constant approximating Euler’s number, the base of natural logarithms.",
        "Expected result: 1.0"
      ]
    },
    "independent": {
      "task": "Write a complete Example.java program that prints the result of Math.exp(0). Run it in your IDE and compare the result.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.exp(0));\n    }\n}"
    },
    "quiz": [
      {
        "q": "Predict the output of Math.E.",
        "o": [
          "2.718281828459045",
          "Compile error",
          "No output",
          "An exception"
        ],
        "a": 0,
        "why": "E is a static final double constant approximating Euler’s number, the base of natural logarithms."
      },
      {
        "q": "Predict the output of Math.exp(0).",
        "o": [
          "Compile error",
          "1.0",
          "No output",
          "An exception"
        ],
        "a": 1,
        "why": "Model continuous growth using exponential functions."
      },
      {
        "q": "What is the base of natural logarithms?",
        "o": [
          "Math.PI",
          "10",
          "Math.E",
          "0"
        ],
        "a": 2,
        "why": "E is a static final double constant approximating Euler’s number, the base of natural logarithms."
      }
    ],
    "drill": {
      "prompt": "Write the Java expression for the basic example from memory: Math.E (use the same arguments).",
      "answer": "Math.E"
    },
    "recap": [
      "E is a static final double constant approximating Euler’s number, the base of natural logarithms.",
      "E is a field, not a method. Math.exp(x) computes e raised to x."
    ],
    "mastery": [
      "I can explain the concept without notes.",
      "I can predict the output and explain why.",
      "I can write and run a related Java program independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[7] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Absolute difference",
      "task": "Print the distance between 18 and 30.",
      "hint": "Use abs on the difference.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(18 - 30));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Highest score",
      "task": "Print the larger of 85 and 92.",
      "hint": "Use max.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.max(85, 92));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Square root calculator",
      "task": "Find the side of a square with area 169.",
      "hint": "Use sqrt.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.sqrt(169));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Power calculator",
      "task": "Calculate 3 to the fourth power.",
      "hint": "Use pow.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(3, 4));\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Rounding",
      "task": "Print round, ceil and floor of 7.6.",
      "hint": "Call each method separately.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        System.out.println(Math.round(7.6));\n        System.out.println(Math.ceil(7.6));\n        System.out.println(Math.floor(7.6));\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Basic calculator",
      "task": "Use switch to perform +, -, *, or / on two doubles; guard division by zero.",
      "hint": "Use a char operator and break.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        double a = 12, b = 4;\n        char op = '/';\n        switch (op) {\n        case '+': System.out.println(a + b); break;\n        case '-': System.out.println(a - b); break;\n        case '*': System.out.println(a * b); break;\n        case '/': if (b == 0) System.out.println(\"Cannot divide by zero\"); else System.out.println(a / b); break;\n        default: System.out.println(\"Invalid operator\");\n        }\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Random number generator",
      "task": "Generate ten random integers from 10 to 20 inclusive.",
      "hint": "Range size is 11.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        for (int i = 0; i < 10; i++) {\n            System.out.println(10 + (int)(Math.random() * 11));\n        }\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Geometry calculations",
      "task": "Print area and circumference for radius 6.",
      "hint": "Use PI and pow.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        double r = 6;\n        System.out.println(Math.PI * Math.pow(r, 2));\n        System.out.println(2 * Math.PI * r);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Shipping boxes",
      "task": "Calculate boxes for 53 items with capacity 12.",
      "hint": "Divide by 12.0 and use ceil.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        int boxes = (int)Math.ceil(53 / 12.0);\n        System.out.println(boxes);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Clamp a score",
      "task": "Keep a score of 125 between 0 and 100.",
      "hint": "Nest min and max.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        int score = 125;\n        System.out.println(Math.max(0, Math.min(100, score)));\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Dice frequency experiment",
      "task": "Roll a die 600 times, count each face in an array, and print counts.",
      "hint": "Use a six-element array and zero-based random index.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        int[] counts = new int[6];\n        for (int i = 0; i < 600; i++) counts[(int)(Math.random() * 6)]++;\n        for (int i = 0; i < counts.length; i++) System.out.println((i + 1) + \": \" + counts[i]);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Distance between points",
      "task": "Calculate distance between (2,3) and (5,7) using the Pythagorean formula.",
      "hint": "Square both differences and take the square root.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        double dx = 5 - 2, dy = 7 - 3;\n        System.out.println(Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2)));\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Score statistics",
      "task": "For scores 72, 91, 85, 64, print minimum, maximum, rounded average and range.",
      "hint": "Initialize extrema from first element; divide by double length.",
      "solution": "public class Example {\n    public static void main(String[] args) {\n        int[] scores = {72, 91, 85, 64};\n        int min = scores[0], max = scores[0], sum = 0;\n        for (int s : scores) {\n            min = Math.min(min, s);\n            max = Math.max(max, s);\n            sum += s;\n        }\n        System.out.println(min);\n        System.out.println(max);\n        System.out.println(Math.round((double)sum / scores.length));\n        System.out.println(max - min);\n    }\n}"
    }
  ],
  "quiz": [
    {
      "q": "What is abs(-3)?",
      "o": [
        "-3",
        "0",
        "3",
        "NaN"
      ],
      "a": 2,
      "why": "Absolute value is the distance from zero, regardless of sign. The result normally has the same numeric type as the argument."
    },
    {
      "q": "How many arguments does max take?",
      "o": [
        "1",
        "3",
        "Any number",
        "2"
      ],
      "a": 3,
      "why": "max returns the greater of two numeric arguments. Nest calls to compare more than two values."
    },
    {
      "q": "Which value is smaller?",
      "o": [
        "-8",
        "8",
        "0",
        "2"
      ],
      "a": 0,
      "why": "min returns the smaller of two numeric arguments. Negative numbers are smaller than positive numbers."
    },
    {
      "q": "What does sqrt(-1) return?",
      "o": [
        "-1",
        "NaN",
        "0",
        "ArithmeticException"
      ],
      "a": 1,
      "why": "sqrt returns the nonnegative square root as a double. A square root is a number whose square equals the input."
    },
    {
      "q": "Which operator is NOT exponentiation?",
      "o": [
        "Math.pow is a method",
        "No operator is shown",
        "^",
        "All operators are exponentiation"
      ],
      "a": 2,
      "why": "pow(base, exponent) raises a base to a power and returns double. A negative exponent can represent a reciprocal."
    },
    {
      "q": "What type does round(2.5) return?",
      "o": [
        "int",
        "double",
        "float",
        "long"
      ],
      "a": 3,
      "why": "round chooses the nearest integer, with ties toward positive infinity. A double argument returns long; a float argument returns int."
    },
    {
      "q": "What is ceil(-2.7)?",
      "o": [
        "-2.0",
        "-3.0",
        "2.0",
        "-2.7"
      ],
      "a": 0,
      "why": "ceil returns the smallest mathematical integer greater than or equal to the input, as double."
    },
    {
      "q": "What is floor(-2.7)?",
      "o": [
        "-2.0",
        "-3.0",
        "3.0",
        "-2.7"
      ],
      "a": 1,
      "why": "floor returns the greatest mathematical integer less than or equal to the input, as double."
    },
    {
      "q": "How do you access the circle constant?",
      "o": [
        "Math.PI()",
        "Math.pi",
        "new Math.PI()",
        "Math.PI"
      ],
      "a": 3,
      "why": "PI is a static final double constant approximating the ratio of a circle circumference to its diameter."
    },
    {
      "q": "What is the base of natural logarithms?",
      "o": [
        "Math.E",
        "Math.PI",
        "10",
        "0"
      ],
      "a": 0,
      "why": "E is a static final double constant approximating Euler’s number, the base of natural logarithms."
    }
  ],
  "drills": [
    {
      "prompt": "Write an expression for Math.abs() using -8 as shown in the lesson.",
      "answer": "Math.abs(-8)"
    },
    {
      "prompt": "Write an expression for Math.sqrt() using 81 as shown in the lesson.",
      "answer": "Math.sqrt(81)"
    },
    {
      "prompt": "Write an expression for Math.pow() using 2, 3 as shown in the lesson.",
      "answer": "Math.pow(2, 3)"
    },
    {
      "prompt": "Write an expression for Math.ceil() using 4.2 as shown in the lesson.",
      "answer": "Math.ceil(4.2)"
    },
    {
      "prompt": "Write the constant for Math.PI",
      "answer": "Math.PI"
    }
  ]
};
