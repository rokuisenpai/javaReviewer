/* Module 8: Introduction to Object-Oriented Programming */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m8-l1": {
    "objectives": [
      "Explain Introduction to OOP in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type.",
    "why": "Keep a student’s information and actions together.",
    "syntax": "class Student { String name; }",
    "breakdown": [
      [
        "class Student { String name; }",
        "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name = \"Ana\"; void greet() { System.out.println(name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}",
    "output": "Ana",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name = \"Ana\"; void greet() { System.out.println(name); } }",
        "Defines the model type and its members: OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "s.greet();",
        "Calls an operation on the referenced object."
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
      "text": "Keep a student’s information and actions together. Expected output: Leo",
      "code": "public class Example {\n    static class Student { String name = \"Leo\"; void greet() { System.out.println(name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}"
    },
    "mistakes": [
      "A class is not an individual object.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type.",
        "Expected output: Ana"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Student. Use these operations: Student s = new Student(); s.greet(); Expected output: Leo.",
      "solution": "public class Example {\n    static class Student { String name = \"Leo\"; void greet() { System.out.println(name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}"
    },
    "quiz": [
      {
        "q": "What groups data and behavior?",
        "o": [
          "An operator",
          "An object",
          "A loop"
        ],
        "a": 1,
        "why": "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Compilation error",
          "No output",
          "Ana"
        ],
        "a": 2,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Leo",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Introduction to OOP (use the same names as the syntax example).",
      "answer": "class Student { String name; }"
    },
    "recap": [
      "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type.",
      "A class is not an individual object."
    ],
    "mastery": [
      "I can explain Introduction to OOP without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l2": {
    "objectives": [
      "Explain Procedural Programming vs OOP in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods.",
    "why": "Choose an organization that keeps related responsibilities clear.",
    "syntax": "void show() { System.out.println(name); }",
    "breakdown": [
      [
        "void show() { System.out.println(name); }",
        "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name = \"Ana\"; void show() { System.out.println(name); } }\n    public static void main(String[] args) {\n        String name = \"Ana\";\n        System.out.println(name);\n        Student s = new Student();\n        s.show();\n    }\n}",
    "output": "Ana\nAna",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name = \"Ana\"; void show() { System.out.println(name); } }",
        "Defines the model type and its members: Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "String name = \"Ana\";",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "System.out.println(name);",
        "Prints the current value of the expression."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "s.show();",
        "Calls an operation on the referenced object."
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
      "text": "Choose an organization that keeps related responsibilities clear. Expected output: 20 / 20",
      "code": "public class Example {\n    static class Car { int speed = 20; void show() { System.out.println(speed); } }\n    public static void main(String[] args) {\n        int speed = 20;\n        System.out.println(speed);\n        Car c = new Car();\n        c.show();\n    }\n}"
    },
    "mistakes": [
      "OOP does not eliminate procedures or guarantee better design.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods.",
        "Expected output: Ana / Ana"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: int speed = 20; System.out.println(speed); Car c = new Car(); c.show(); Expected output: 20 / 20.",
      "solution": "public class Example {\n    static class Car { int speed = 20; void show() { System.out.println(speed); } }\n    public static void main(String[] args) {\n        int speed = 20;\n        System.out.println(speed);\n        Car c = new Car();\n        c.show();\n    }\n}"
    },
    "quiz": [
      {
        "q": "What distinguishes the object-oriented example?",
        "o": [
          "It cannot use methods",
          "It cannot use variables",
          "Data and behavior belong to an object"
        ],
        "a": 2,
        "why": "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Ana\nAna",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "20\n20",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Procedural Programming vs OOP (use the same names as the syntax example).",
      "answer": "void show() { System.out.println(name); }"
    },
    "recap": [
      "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods.",
      "OOP does not eliminate procedures or guarantee better design."
    ],
    "mastery": [
      "I can explain Procedural Programming vs OOP without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l3": {
    "objectives": [
      "Explain Classes in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance.",
    "why": "Reuse a single definition for many students.",
    "syntax": "class Student { int grade; }",
    "breakdown": [
      [
        "class Student { int grade; }",
        "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { int grade = 90; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        System.out.println(s.grade);\n    }\n}",
    "output": "90",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { int grade = 90; }",
        "Defines the model type and its members: A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "System.out.println(s.grade);",
        "Prints the current value of the expression."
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
      "text": "Reuse a single definition for many students. Expected output: Red",
      "code": "public class Example {\n    static class Car { String color = \"Red\"; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        System.out.println(c.color);\n    }\n}"
    },
    "mistakes": [
      "Class names are case-sensitive; use PascalCase by convention.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance.",
        "Expected output: 90"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car c = new Car(); System.out.println(c.color); Expected output: Red.",
      "solution": "public class Example {\n    static class Car { String color = \"Red\"; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        System.out.println(c.color);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which keyword declares a class?",
        "o": [
          "class",
          "new",
          "void"
        ],
        "a": 0,
        "why": "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "No output",
          "90",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "No output",
          "Red"
        ],
        "a": 2,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Classes (use the same names as the syntax example).",
      "answer": "class Student { int grade; }"
    },
    "recap": [
      "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance.",
      "Class names are case-sensitive; use PascalCase by convention."
    ],
    "mastery": [
      "I can explain Classes without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l4": {
    "objectives": [
      "Explain Objects in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object.",
    "why": "Represent individual records independently.",
    "syntax": "Student s = new Student();",
    "breakdown": [
      [
        "Student s = new Student();",
        "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name; }\n    public static void main(String[] args) {\n        Student a = new Student();\n        Student b = new Student();\n        a.name = \"Ana\";\n        b.name = \"Leo\";\n        System.out.println(a.name + \" \" + b.name);\n    }\n}",
    "output": "Ana Leo",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name; }",
        "Defines the model type and its members: An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student a = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "Student b = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "a.name = \"Ana\";",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "b.name = \"Leo\";",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "System.out.println(a.name + \" \" + b.name);",
        "Prints the current value of the expression."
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
      "text": "Represent individual records independently. Expected output: 30",
      "code": "public class Example {\n    static class Car { int speed; }\n    public static void main(String[] args) {\n        Car a = new Car();\n        Car b = a;\n        b.speed = 30;\n        System.out.println(a.speed);\n    }\n}"
    },
    "mistakes": [
      "Assigning a reference does not copy the object.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object.",
        "Expected output: Ana Leo"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car a = new Car(); Car b = a; b.speed = 30; System.out.println(a.speed); Expected output: 30.",
      "solution": "public class Example {\n    static class Car { int speed; }\n    public static void main(String[] args) {\n        Car a = new Car();\n        Car b = a;\n        b.speed = 30;\n        System.out.println(a.speed);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does Car b = a copy?",
        "o": [
          "The class declaration",
          "The reference",
          "All object fields into a new object"
        ],
        "a": 1,
        "why": "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Compilation error",
          "No output",
          "Ana Leo"
        ],
        "a": 2,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "30",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Objects (use the same names as the syntax example).",
      "answer": "Student s = new Student();"
    },
    "recap": [
      "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object.",
      "Assigning a reference does not copy the object."
    ],
    "mastery": [
      "I can explain Objects without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l5": {
    "objectives": [
      "Explain Fields in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class.",
    "why": "Store values that remain available across method calls.",
    "syntax": "int grade;",
    "breakdown": [
      [
        "int grade;",
        "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { int grade; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        System.out.println(s.grade);\n        s.grade = 85;\n        System.out.println(s.grade);\n    }\n}",
    "output": "0\n85",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { int grade; }",
        "Defines the model type and its members: Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "System.out.println(s.grade);",
        "Prints the current value of the expression."
      ],
      [
        "s.grade = 85;",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "System.out.println(s.grade);",
        "Prints the current value of the expression."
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
      "text": "Store values that remain available across method calls. Expected output: 40 4",
      "code": "public class Example {\n    static class Car { int speed; static int wheels = 4; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.speed = 40;\n        System.out.println(c.speed + \" \" + Car.wheels);\n    }\n}"
    },
    "mistakes": [
      "Local variables do not receive automatic default values like fields.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class.",
        "Expected output: 0 / 85"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car c = new Car(); c.speed = 40; System.out.println(c.speed + \" \" + Car.wheels); Expected output: 40 4.",
      "solution": "public class Example {\n    static class Car { int speed; static int wheels = 4; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.speed = 40;\n        System.out.println(c.speed + \" \" + Car.wheels);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What is the default value of an int instance field?",
        "o": [
          "null",
          "Undefined",
          "0"
        ],
        "a": 2,
        "why": "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "0\n85",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "40 4",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Fields (use the same names as the syntax example).",
      "answer": "int grade;"
    },
    "recap": [
      "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class.",
      "Local variables do not receive automatic default values like fields."
    ],
    "mastery": [
      "I can explain Fields without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l6": {
    "objectives": [
      "Explain Attributes in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword.",
    "why": "Model meaningful properties such as a student name and grade.",
    "syntax": "String name;",
    "breakdown": [
      [
        "String name;",
        "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name; int grade; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.name = \"Ana\";\n        s.grade = 92;\n        System.out.println(s.name + \": \" + s.grade);\n    }\n}",
    "output": "Ana: 92",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name; int grade; }",
        "Defines the model type and its members: An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "s.name = \"Ana\";",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "s.grade = 92;",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "System.out.println(s.name + \": \" + s.grade);",
        "Prints the current value of the expression."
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
      "text": "Model meaningful properties such as a student name and grade. Expected output: Blue false",
      "code": "public class Example {\n    static class Car { String color; boolean running; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.color = \"Blue\";\n        System.out.println(c.color + \" \" + c.running);\n    }\n}"
    },
    "mistakes": [
      "Choose appropriate types; a boolean is useful for yes/no properties.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword.",
        "Expected output: Ana: 92"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car c = new Car(); c.color = \"Blue\"; System.out.println(c.color + \" \" + c.running); Expected output: Blue false.",
      "solution": "public class Example {\n    static class Car { String color; boolean running; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.color = \"Blue\";\n        System.out.println(c.color + \" \" + c.running);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which type fits a running/not-running attribute?",
        "o": [
          "boolean",
          "double",
          "void"
        ],
        "a": 0,
        "why": "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "No output",
          "Ana: 92",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "No output",
          "Blue false"
        ],
        "a": 2,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Attributes (use the same names as the syntax example).",
      "answer": "String name;"
    },
    "recap": [
      "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword.",
      "Choose appropriate types; a boolean is useful for yes/no properties."
    ],
    "mastery": [
      "I can explain Attributes without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l7": {
    "objectives": [
      "Explain Behaviors in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields.",
    "why": "Give objects useful actions instead of scattering related logic.",
    "syntax": "void accelerate() { speed += 10; }",
    "breakdown": [
      [
        "void accelerate() { speed += 10; }",
        "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Car { int speed; void accelerate() { speed += 10; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.accelerate();\n        System.out.println(c.speed);\n    }\n}",
    "output": "10",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Car { int speed; void accelerate() { speed += 10; } }",
        "Defines the model type and its members: Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Car c = new Car();",
        "Creates a new instance and stores its reference."
      ],
      [
        "c.accelerate();",
        "Calls an operation on the referenced object."
      ],
      [
        "System.out.println(c.speed);",
        "Prints the current value of the expression."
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
      "text": "Give objects useful actions instead of scattering related logic. Expected output: Hi Ana",
      "code": "public class Example {\n    static class Student { String name = \"Ana\"; void greet() { System.out.println(\"Hi \" + name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}"
    },
    "mistakes": [
      "Declaring a method does not execute it; call it with parentheses.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields.",
        "Expected output: 10"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Student. Use these operations: Student s = new Student(); s.greet(); Expected output: Hi Ana.",
      "solution": "public class Example {\n    static class Student { String name = \"Ana\"; void greet() { System.out.println(\"Hi \" + name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.greet();\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which statement invokes a behavior?",
        "o": [
          "class Car",
          "c.accelerate();",
          "int speed;"
        ],
        "a": 1,
        "why": "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Compilation error",
          "No output",
          "10"
        ],
        "a": 2,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Hi Ana",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Behaviors (use the same names as the syntax example).",
      "answer": "void accelerate() { speed += 10; }"
    },
    "recap": [
      "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields.",
      "Declaring a method does not execute it; call it with parentheses."
    ],
    "mastery": [
      "I can explain Behaviors without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l8": {
    "objectives": [
      "Explain State and Behavior in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state.",
    "why": "Track changes such as deposits into an account.",
    "syntax": "void deposit(int amount) { balance += amount; }",
    "breakdown": [
      [
        "void deposit(int amount) { balance += amount; }",
        "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class BankAccount { int balance; void deposit(int amount) { balance += amount; } }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        a.deposit(50);\n        a.deposit(20);\n        System.out.println(a.balance);\n    }\n}",
    "output": "70",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class BankAccount { int balance; void deposit(int amount) { balance += amount; } }",
        "Defines the model type and its members: State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "BankAccount a = new BankAccount();",
        "Creates a new instance and stores its reference."
      ],
      [
        "a.deposit(50);",
        "Calls an operation on the referenced object."
      ],
      [
        "a.deposit(20);",
        "Calls an operation on the referenced object."
      ],
      [
        "System.out.println(a.balance);",
        "Prints the current value of the expression."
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
      "text": "Track changes such as deposits into an account. Expected output: 0",
      "code": "public class Example {\n    static class Car { int speed; void stop() { speed = 0; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.speed = 60;\n        c.stop();\n        System.out.println(c.speed);\n    }\n}"
    },
    "mistakes": [
      "A real banking system needs validation and precise monetary representation; these examples use whole units only.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state.",
        "Expected output: 70"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car c = new Car(); c.speed = 60; c.stop(); System.out.println(c.speed); Expected output: 0.",
      "solution": "public class Example {\n    static class Car { int speed; void stop() { speed = 0; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.speed = 60;\n        c.stop();\n        System.out.println(c.speed);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which represents state?",
        "o": [
          "The deposit method declaration",
          "The class keyword",
          "The current balance"
        ],
        "a": 2,
        "why": "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "70",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "0",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: State and Behavior (use the same names as the syntax example).",
      "answer": "void deposit(int amount) { balance += amount; }"
    },
    "recap": [
      "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state.",
      "A real banking system needs validation and precise monetary representation; these examples use whole units only."
    ],
    "mastery": [
      "I can explain State and Behavior without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l9": {
    "objectives": [
      "Explain Object Instantiation in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor.",
    "why": "Create separate instances from one class.",
    "syntax": "Car c = new Car();",
    "breakdown": [
      [
        "Car c = new Car();",
        "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Car { int speed; }\n    public static void main(String[] args) {\n        Car a = new Car();\n        Car b = new Car();\n        a.speed = 25;\n        System.out.println(b.speed);\n    }\n}",
    "output": "0",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Car { int speed; }",
        "Defines the model type and its members: The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Car a = new Car();",
        "Creates a new instance and stores its reference."
      ],
      [
        "Car b = new Car();",
        "Creates a new instance and stores its reference."
      ],
      [
        "a.speed = 25;",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "System.out.println(b.speed);",
        "Prints the current value of the expression."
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
      "text": "Create separate instances from one class. Expected output: Mia",
      "code": "public class Example {\n    static class Student { String name; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.name = \"Mia\";\n        System.out.println(s.name);\n    }\n}"
    },
    "mistakes": [
      "A declaration such as Car c; alone does not create an object.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor.",
        "Expected output: 0"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Student. Use these operations: Student s = new Student(); s.name = \"Mia\"; System.out.println(s.name); Expected output: Mia.",
      "solution": "public class Example {\n    static class Student { String name; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.name = \"Mia\";\n        System.out.println(s.name);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Which keyword creates an instance?",
        "o": [
          "new",
          "class",
          "static"
        ],
        "a": 0,
        "why": "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "No output",
          "0",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "No output",
          "Mia"
        ],
        "a": 2,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Object Instantiation (use the same names as the syntax example).",
      "answer": "Car c = new Car();"
    },
    "recap": [
      "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor.",
      "A declaration such as Car c; alone does not create an object."
    ],
    "mastery": [
      "I can explain Object Instantiation without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l10": {
    "objectives": [
      "Explain this Keyword in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name.",
    "why": "Avoid accidentally assigning a parameter to itself.",
    "syntax": "this.name = name;",
    "breakdown": [
      [
        "this.name = name;",
        "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name; void setName(String name) { this.name = name; } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.setName(\"Ana\");\n        System.out.println(s.name);\n    }\n}",
    "output": "Ana",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name; void setName(String name) { this.name = name; } }",
        "Defines the model type and its members: Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "s.setName(\"Ana\");",
        "Calls an operation on the referenced object."
      ],
      [
        "System.out.println(s.name);",
        "Prints the current value of the expression."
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
      "text": "Avoid accidentally assigning a parameter to itself. Expected output: 45",
      "code": "public class Example {\n    static class Car { int speed; void setSpeed(int speed) { this.speed = speed; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.setSpeed(45);\n        System.out.println(c.speed);\n    }\n}"
    },
    "mistakes": [
      "this cannot be used in a static context without an instance.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name.",
        "Expected output: Ana"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using Car. Use these operations: Car c = new Car(); c.setSpeed(45); System.out.println(c.speed); Expected output: 45.",
      "solution": "public class Example {\n    static class Car { int speed; void setSpeed(int speed) { this.speed = speed; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.setSpeed(45);\n        System.out.println(c.speed);\n    }\n}"
    },
    "quiz": [
      {
        "q": "What does this.name refer to?",
        "o": [
          "Every object’s field",
          "The current object’s field",
          "A local parameter only"
        ],
        "a": 1,
        "why": "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Compilation error",
          "No output",
          "Ana"
        ],
        "a": 2,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "45",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: this Keyword (use the same names as the syntax example).",
      "answer": "this.name = name;"
    },
    "recap": [
      "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name.",
      "this cannot be used in a static context without an instance."
    ],
    "mastery": [
      "I can explain this Keyword without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  },
  "m8-l11": {
    "objectives": [
      "Explain Basic OOP Program Structure in your own words",
      "Trace the example and identify the object or member involved",
      "Write a related Java program independently"
    ],
    "intro": "A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file.",
    "why": "Separate the application entry point from the objects it manages.",
    "syntax": "Student s = new Student();",
    "breakdown": [
      [
        "Student s = new Student();",
        "A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file."
      ],
      [
        "Model class",
        "Defines the members used by the example."
      ],
      [
        "main",
        "Creates or uses instances and displays results."
      ]
    ],
    "example": "public class Example {\n    static class Student { String name; void show() { System.out.println(name); } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.name = \"Ana\";\n        s.show();\n    }\n}",
    "output": "Ana",
    "lines": [
      [
        "public class Example {",
        "Defines the public application class; save as Example.java."
      ],
      [
        "static class Student { String name; void show() { System.out.println(name); } }",
        "Defines the model type and its members: A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point; creates and uses objects."
      ],
      [
        "Student s = new Student();",
        "Creates a new instance and stores its reference."
      ],
      [
        "s.name = \"Ana\";",
        "Assigns the value on the right to the variable or field on the left."
      ],
      [
        "s.show();",
        "Calls an operation on the referenced object."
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
      "text": "Separate the application entry point from the objects it manages. Expected output: 100",
      "code": "public class Example {\n    static class BankAccount { int balance; void deposit(int amount) { if (amount > 0) balance += amount; } }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        a.deposit(100);\n        a.deposit(-10);\n        System.out.println(a.balance);\n    }\n}"
    },
    "mistakes": [
      "Save the public Example class in Example.java. Nested static classes still have instance fields.",
      "Use exact Java capitalization and terminate statements with semicolons."
    ],
    "guided": {
      "task": "Trace the basic example by hand, then run it in your IDE. Explain each printed value.",
      "hints": [
        "A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file.",
        "Expected output: Ana"
      ]
    },
    "independent": {
      "task": "Recreate the practical example independently using BankAccount. Use these operations: BankAccount a = new BankAccount(); a.deposit(100); a.deposit(-10); System.out.println(a.balance); Expected output: 100.",
      "solution": "public class Example {\n    static class BankAccount { int balance; void deposit(int amount) { if (amount > 0) balance += amount; } }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        a.deposit(100);\n        a.deposit(-10);\n        System.out.println(a.balance);\n    }\n}"
    },
    "quiz": [
      {
        "q": "Where does execution begin?",
        "o": [
          "Every field declaration",
          "Every class declaration",
          "main method"
        ],
        "a": 2,
        "why": "A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file."
      },
      {
        "q": "What is the basic example output? ",
        "o": [
          "Ana",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the statements in main in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "100",
          "Compilation error"
        ],
        "a": 1,
        "why": "Follow the assignments and method calls on each object."
      }
    ],
    "drill": {
      "prompt": "Write this syntax from memory: Basic OOP Program Structure (use the same names as the syntax example).",
      "answer": "Student s = new Student();"
    },
    "recap": [
      "A runnable program can have a main entry point and model classes. Main coordinates objects; model classes hold related fields and methods. Here a static nested class keeps each example in one file.",
      "Save the public Example class in Example.java. Nested static classes still have instance fields."
    ],
    "mastery": [
      "I can explain Basic OOP Program Structure without notes.",
      "I can trace the example and explain its output.",
      "I can write a related program independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[8] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Student record",
      "task": "Create a Student with name Kim and print it. Expected output: Kim",
      "hint": "Use a String field.",
      "solution": "public class Example {\n    static class Student { String name; }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.name = \"Kim\";\n        System.out.println(s.name);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Car speed",
      "task": "Create a Car and print speed 35. Expected output: 35",
      "hint": "Use an int field.",
      "solution": "public class Example {\n    static class Car { int speed; }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.speed = 35;\n        System.out.println(c.speed);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Default state",
      "task": "Print the default balance of a new account. Expected output: 0",
      "hint": "Instance int fields default to zero.",
      "solution": "public class Example {\n    static class BankAccount { int balance; }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        System.out.println(a.balance);\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Call a method",
      "task": "Create and call a start method. Expected output: Started",
      "hint": "Use void and parentheses.",
      "solution": "public class Example {\n    static class Car { void start() { System.out.println(\"Started\"); } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.start();\n    }\n}"
    },
    {
      "level": "Beginner",
      "title": "Two students",
      "task": "Create two students named A and B; print AB. Expected output: AB",
      "hint": "Use new twice.",
      "solution": "public class Example {\n    static class Student { String name; }\n    public static void main(String[] args) {\n        Student a = new Student();\n        Student b = new Student();\n        a.name = \"A\";\n        b.name = \"B\";\n        System.out.println(a.name + b.name);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Accelerate twice",
      "task": "Increase speed by five twice. Expected output: 10",
      "hint": "Keep speed as a field.",
      "solution": "public class Example {\n    static class Car { int speed; void accelerate() { speed += 5; } }\n    public static void main(String[] args) {\n        Car c = new Car();\n        c.accelerate();\n        c.accelerate();\n        System.out.println(c.speed);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Name setter",
      "task": "Use this to set a student name to Jo. Expected output: Jo",
      "hint": "Distinguish field and parameter.",
      "solution": "public class Example {\n    static class Student { String name; void setName(String name) { this.name = name; } }\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.setName(\"Jo\");\n        System.out.println(s.name);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Reference alias",
      "task": "Show that two references can share one car. Expected output: 70",
      "hint": "Assign b = a.",
      "solution": "public class Example {\n    static class Car { int speed; }\n    public static void main(String[] args) {\n        Car a = new Car();\n        Car b = a;\n        b.speed = 70;\n        System.out.println(a.speed);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Deposit validation",
      "task": "Accept only positive deposits. Expected output: 40",
      "hint": "Use an if statement.",
      "solution": "public class Example {\n    static class BankAccount { int balance; void deposit(int n) { if (n > 0) balance += n; } }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        a.deposit(40);\n        a.deposit(-5);\n        System.out.println(a.balance);\n    }\n}"
    },
    {
      "level": "Intermediate",
      "title": "Shared count",
      "task": "Count two registrations using a shared field. Expected output: 2",
      "hint": "Use static int count.",
      "solution": "public class Example {\n    static class Student { static int count; void register() { count++; } }\n    public static void main(String[] args) {\n        Student a = new Student();\n        Student b = new Student();\n        a.register();\n        b.register();\n        System.out.println(Student.count);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Account withdrawal",
      "task": "Deposit 100, withdraw 30, reject withdrawal of 90. Expected output: 70",
      "hint": "Check positive amount and available balance.",
      "solution": "public class Example {\n    static class BankAccount { int balance; void deposit(int n) { if (n > 0) balance += n; } void withdraw(int n) { if (n > 0 && n <= balance) balance -= n; } }\n    public static void main(String[] args) {\n        BankAccount a = new BankAccount();\n        a.deposit(100);\n        a.withdraw(30);\n        a.withdraw(90);\n        System.out.println(a.balance);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Student roster",
      "task": "Use an array of two students and calculate their average grade. Expected output: 85",
      "hint": "Use enhanced for and integer grades.",
      "solution": "public class Example {\n    static class Student { String name; int grade; }\n    public static void main(String[] args) {\n        Student[] roster = {new Student(), new Student()};\n        roster[0].name = \"A\";\n        roster[0].grade = 80;\n        roster[1].name = \"B\";\n        roster[1].grade = 90;\n        int total = 0;\n        for (Student s : roster) total += s.grade;\n        System.out.println(total / roster.length);\n    }\n}"
    },
    {
      "level": "Advanced",
      "title": "Car fleet",
      "task": "Manage two cars independently; stop only the first. Expected output: 0 / 50",
      "hint": "Store objects in an array and call methods on each.",
      "solution": "public class Example {\n    static class Car { int speed; void accelerate(int n) { if (n > 0) speed += n; } void stop() { speed = 0; } }\n    public static void main(String[] args) {\n        Car[] fleet = {new Car(), new Car()};\n        fleet[0].accelerate(30);\n        fleet[1].accelerate(50);\n        fleet[0].stop();\n        for (Car c : fleet) System.out.println(c.speed);\n    }\n}"
    }
  ],
  "quiz": [
    {
      "q": "What groups data and behavior?",
      "o": [
        "An operator",
        "An object",
        "A loop"
      ],
      "a": 1,
      "why": "OOP groups related data and operations into objects. A class describes a type; an object is an instance of that type."
    },
    {
      "q": "What distinguishes the object-oriented example?",
      "o": [
        "It cannot use methods",
        "It cannot use variables",
        "Data and behavior belong to an object"
      ],
      "a": 2,
      "why": "Procedural code organizes work around procedures and data passed to them. OOP organizes related state and behavior around objects. Java supports both styles through methods."
    },
    {
      "q": "Which keyword declares a class?",
      "o": [
        "class",
        "new",
        "void"
      ],
      "a": 0,
      "why": "A class declaration defines a new type and describes its members. It is a blueprint, not a particular instance."
    },
    {
      "q": "What does Car b = a copy?",
      "o": [
        "The class declaration",
        "The reference",
        "All object fields into a new object"
      ],
      "a": 1,
      "why": "An object has identity, state and potentially behavior. A reference variable points to an object; two references can point to the same object."
    },
    {
      "q": "What is the default value of an int instance field?",
      "o": [
        "null",
        "Undefined",
        "0"
      ],
      "a": 2,
      "why": "Fields are variables declared in a class outside methods. Instance fields belong to each object; static fields belong to the class."
    },
    {
      "q": "Which type fits a running/not-running attribute?",
      "o": [
        "boolean",
        "double",
        "void"
      ],
      "a": 0,
      "why": "An attribute is a characteristic of an object, commonly represented by a field in Java. It is a design term, not a separate Java keyword."
    },
    {
      "q": "Which statement invokes a behavior?",
      "o": [
        "class Car",
        "c.accelerate();",
        "int speed;"
      ],
      "a": 1,
      "why": "Behavior describes what an object can do. Instance methods implement operations and can read or modify its fields."
    },
    {
      "q": "Which represents state?",
      "o": [
        "The deposit method declaration",
        "The class keyword",
        "The current balance"
      ],
      "a": 2,
      "why": "State is the current collection of field values. Behavior can observe or change state. Each object maintains its own instance state."
    },
    {
      "q": "Which keyword creates an instance?",
      "o": [
        "new",
        "class",
        "static"
      ],
      "a": 0,
      "why": "The new expression creates an object and invokes a constructor. A reference variable can store the result. If no constructor is declared, Java supplies a default no-argument constructor."
    },
    {
      "q": "What does this.name refer to?",
      "o": [
        "Every object’s field",
        "The current object’s field",
        "A local parameter only"
      ],
      "a": 1,
      "why": "Inside an instance method, this refers to the current object. Use it to distinguish a field from a parameter with the same name."
    }
  ],
  "drills": [
    {
      "prompt": "Recall Classes syntax using the lesson names.",
      "answer": "class Student { int grade; }"
    },
    {
      "prompt": "Recall Fields syntax using the lesson names.",
      "answer": "int grade;"
    },
    {
      "prompt": "Recall Behaviors syntax using the lesson names.",
      "answer": "void accelerate() { speed += 10; }"
    },
    {
      "prompt": "Recall Object Instantiation syntax using the lesson names.",
      "answer": "Car c = new Car();"
    },
    {
      "prompt": "Recall this Keyword syntax using the lesson names.",
      "answer": "this.name = name;"
    }
  ]
};
