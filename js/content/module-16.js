window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m16-l1": {
    "objectives": [
      "Explain Introduction to Abstraction",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "Abstraction exposes what an operation does while hiding unnecessary implementation details.",
    "why": "A caller can request a payment without knowing how the payment provider works.",
    "syntax": "interface Payment { void pay(int amount); }",
    "breakdown": [
      [
        "interface Payment { void pay(int amount); }",
        "Abstraction exposes what an operation does while hiding unnecessary implementation details."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Payment { void pay(int amount); }\nclass Cash implements Payment { public void pay(int amount) { System.out.println(\"Cash: \" + amount); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Cash(); p.pay(50);\n    }\n}\n",
    "output": "Cash: 50",
    "lines": [
      [
        "interface Payment { void pay(int amount); }",
        "Abstraction exposes what an operation does while hiding unnecessary implementation details."
      ],
      [
        "class Cash implements Payment { public void pay(int amount) { System.out.println(\"Cash: \" + amount); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Payment p = new Cash(); p.pay(50);",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Cash: 120",
      "code": "interface Payment { void pay(int amount); }\nclass Cash implements Payment { public void pay(int amount) { System.out.println(\"Cash: \" + amount); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Cash(); p.pay(120);\n    }\n}\n"
    },
    "mistakes": [
      "Abstraction is not the same as making every field private."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "Abstraction exposes what an operation does while hiding unnecessary implementation details.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Cash: 120",
      "solution": "interface Payment { void pay(int amount); }\nclass Cash implements Payment { public void pay(int amount) { System.out.println(\"Cash: \" + amount); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Cash(); p.pay(120);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does abstraction emphasize?",
        "o": [
          "Every internal implementation detail",
          "None of these",
          "What an operation does"
        ],
        "a": 2,
        "why": "Abstraction exposes what an operation does while hiding unnecessary implementation details."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Cash: 50",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Cash: 120",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Abstraction from memory.",
      "answer": "interface Payment { void pay(int amount); }"
    },
    "recap": [
      "Abstraction exposes what an operation does while hiding unnecessary implementation details.",
      "Abstraction is not the same as making every field private."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l2": {
    "objectives": [
      "Explain Abstract Classes",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods.",
    "why": "Related shapes can share a name while calculating area differently.",
    "syntax": "abstract class Shape { abstract int area(); }",
    "breakdown": [
      [
        "abstract class Shape { abstract int area(); }",
        "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "abstract class Shape { abstract int area(); }\nclass Square extends Shape { int side; Square(int s) { side=s; } int area() { return side*side; } }\npublic class Example {\n    public static void main(String[] args) {\n        Shape s = new Square(4); System.out.println(s.area());\n    }\n}\n",
    "output": "16",
    "lines": [
      [
        "abstract class Shape { abstract int area(); }",
        "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods."
      ],
      [
        "class Square extends Shape { int side; Square(int s) { side=s; } int area() { return side*side; } }",
        "Provides the concrete implementation of the declared contract."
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
        "Shape s = new Square(4); System.out.println(s.area());",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 49",
      "code": "abstract class Shape { abstract int area(); }\nclass Square extends Shape { int side; Square(int s) { side=s; } int area() { return side*side; } }\npublic class Example {\n    public static void main(String[] args) {\n        Shape s = new Square(7); System.out.println(s.area());\n    }\n}\n"
    },
    "mistakes": [
      "Do not write new Shape() when Shape is abstract."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 49",
      "solution": "abstract class Shape { abstract int area(); }\nclass Square extends Shape { int side; Square(int s) { side=s; } int area() { return side*side; } }\npublic class Example {\n    public static void main(String[] args) {\n        Shape s = new Square(7); System.out.println(s.area());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can an abstract class have a constructor?",
        "o": [
          "None of these",
          "Yes",
          "No"
        ],
        "a": 1,
        "why": "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "16",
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
          "49"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Abstract Classes from memory.",
      "answer": "abstract class Shape { abstract int area(); }"
    },
    "recap": [
      "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods.",
      "Do not write new Shape() when Shape is abstract."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l3": {
    "objectives": [
      "Explain Abstract Methods",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods.",
    "why": "A common contract lets different vehicles provide their own behavior.",
    "syntax": "abstract void start();",
    "breakdown": [
      [
        "abstract void start();",
        "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "abstract class Vehicle { abstract void start(); }\nclass Car extends Vehicle { @Override void start() { System.out.println(\"Engine on\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Vehicle v = new Car(); v.start();\n    }\n}\n",
    "output": "Engine on",
    "lines": [
      [
        "abstract class Vehicle { abstract void start(); }",
        "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods."
      ],
      [
        "class Car extends Vehicle { @Override void start() { System.out.println(\"Engine on\"); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Vehicle v = new Car(); v.start();",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Engine on / Engine on",
      "code": "abstract class Vehicle { abstract void start(); }\nclass Car extends Vehicle { @Override void start() { System.out.println(\"Engine on\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Vehicle v = new Car(); v.start(); v.start();\n    }\n}\n"
    },
    "mistakes": [
      "An abstract method ends with a semicolon, not a body."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Engine on / Engine on",
      "solution": "abstract class Vehicle { abstract void start(); }\nclass Car extends Vehicle { @Override void start() { System.out.println(\"Engine on\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Vehicle v = new Car(); v.start(); v.start();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What ends an abstract method declaration?",
        "o": [
          "A semicolon",
          "An empty method body",
          "None of these"
        ],
        "a": 0,
        "why": "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Engine on"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Engine on\nEngine on",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Abstract Methods from memory.",
      "answer": "abstract void start();"
    },
    "recap": [
      "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods.",
      "An abstract method ends with a semicolon, not a body."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l4": {
    "objectives": [
      "Explain abstract Keyword",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods.",
    "why": "A base class can prevent direct construction even when it provides shared behavior.",
    "syntax": "abstract class Base { }",
    "breakdown": [
      [
        "abstract class Base { }",
        "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "abstract class Base { void greet() { System.out.println(\"Hello\"); } }\nclass Child extends Base { }\npublic class Example {\n    public static void main(String[] args) {\n        new Child().greet();\n    }\n}\n",
    "output": "Hello",
    "lines": [
      [
        "abstract class Base { void greet() { System.out.println(\"Hello\"); } }",
        "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods."
      ],
      [
        "class Child extends Base { }",
        "Provides the concrete implementation of the declared contract."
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
        "new Child().greet();",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Hello / Hello",
      "code": "abstract class Base { void greet() { System.out.println(\"Hello\"); } }\nclass Child extends Base { }\npublic class Example {\n    public static void main(String[] args) {\n        Child c = new Child(); c.greet(); c.greet();\n    }\n}\n"
    },
    "mistakes": [
      "A class cannot be both final and abstract."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Hello / Hello",
      "solution": "abstract class Base { void greet() { System.out.println(\"Hello\"); } }\nclass Child extends Base { }\npublic class Example {\n    public static void main(String[] args) {\n        Child c = new Child(); c.greet(); c.greet();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can an abstract class have only concrete methods?",
        "o": [
          "No",
          "None of these",
          "Yes"
        ],
        "a": 2,
        "why": "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Hello",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Hello\nHello",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for abstract Keyword from memory.",
      "answer": "abstract class Base { }"
    },
    "recap": [
      "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods.",
      "A class cannot be both final and abstract."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l5": {
    "objectives": [
      "Explain Interfaces",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final.",
    "why": "Unrelated classes can support the same capability.",
    "syntax": "interface Printable { void print(); }",
    "breakdown": [
      [
        "interface Printable { void print(); }",
        "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Printable { int LIMIT=5; void print(); }\nclass Report implements Printable { public void print() { System.out.println(\"Report\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Printable p = new Report(); p.print();\n    }\n}\n",
    "output": "Report",
    "lines": [
      [
        "interface Printable { int LIMIT=5; void print(); }",
        "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final."
      ],
      [
        "class Report implements Printable { public void print() { System.out.println(\"Report\"); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Printable p = new Report(); p.print();",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 5 / Report",
      "code": "interface Printable { int LIMIT=5; void print(); }\nclass Report implements Printable { public void print() { System.out.println(\"Report\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Printable.LIMIT); new Report().print();\n    }\n}\n"
    },
    "mistakes": [
      "Interface abstract methods are public; implementations cannot reduce visibility."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 5 / Report",
      "solution": "interface Printable { int LIMIT=5; void print(); }\nclass Report implements Printable { public void print() { System.out.println(\"Report\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Printable.LIMIT); new Report().print();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What are interface fields implicitly?",
        "o": [
          "None of these",
          "public static final",
          "private instance fields"
        ],
        "a": 1,
        "why": "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Report",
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
          "5\nReport"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Interfaces from memory.",
      "answer": "interface Printable { void print(); }"
    },
    "recap": [
      "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final.",
      "Interface abstract methods are public; implementations cannot reduce visibility."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l6": {
    "objectives": [
      "Explain Interface Implementation",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly.",
    "why": "A payment client can switch implementations without changing its calling code.",
    "syntax": "class Card implements Payment { public void pay() { } }",
    "breakdown": [
      [
        "class Card implements Payment { public void pay() { } }",
        "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Payment { void pay(); }\nclass Card implements Payment { public void pay() { System.out.println(\"Card\"); } }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Card(); p.pay();\n    }\n}\n",
    "output": "Card",
    "lines": [
      [
        "interface Payment { void pay(); }",
        "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly."
      ],
      [
        "class Card implements Payment { public void pay() { System.out.println(\"Card\"); } }",
        "Provides the concrete implementation of the declared contract."
      ],
      [
        "class Cash implements Payment { public void pay() { System.out.println(\"Cash\"); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Payment p = new Card(); p.pay();",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Card / Cash",
      "code": "interface Payment { void pay(); }\nclass Card implements Payment { public void pay() { System.out.println(\"Card\"); } }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Card(); p.pay(); p = new Cash(); p.pay();\n    }\n}\n"
    },
    "mistakes": [
      "Use implements for a class implementing an interface, not extends."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Card / Cash",
      "solution": "interface Payment { void pay(); }\nclass Card implements Payment { public void pay() { System.out.println(\"Card\"); } }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment p = new Card(); p.pay(); p = new Cash(); p.pay();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which keyword connects a class to an interface?",
        "o": [
          "implements",
          "extends",
          "None of these"
        ],
        "a": 0,
        "why": "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Card"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Card\nCash",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Interface Implementation from memory.",
      "answer": "class Card implements Payment { public void pay() { } }"
    },
    "recap": [
      "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly.",
      "Use implements for a class implementing an interface, not extends."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l7": {
    "objectives": [
      "Explain Multiple Interface Implementation",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override.",
    "why": "A device can support several independent capabilities.",
    "syntax": "class Phone implements Camera, Player { /* implement methods */ }",
    "breakdown": [
      [
        "class Phone implements Camera, Player { /* implement methods */ }",
        "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Camera { void photo(); }\ninterface Player { void play(); }\nclass Phone implements Camera, Player { public void photo() { System.out.println(\"Photo\"); } public void play() { System.out.println(\"Music\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Phone p = new Phone(); p.photo(); p.play();\n    }\n}\n",
    "output": "Photo\nMusic",
    "lines": [
      [
        "interface Camera { void photo(); }",
        "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override."
      ],
      [
        "interface Player { void play(); }",
        "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override."
      ],
      [
        "class Phone implements Camera, Player { public void photo() { System.out.println(\"Photo\"); } public void play() { System.out.println(\"Music\"); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Phone p = new Phone(); p.photo(); p.play();",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Photo / Music",
      "code": "interface Camera { void photo(); }\ninterface Player { void play(); }\nclass Phone implements Camera, Player { public void photo() { System.out.println(\"Photo\"); } public void play() { System.out.println(\"Music\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Camera c = new Phone(); c.photo(); Player p = new Phone(); p.play();\n    }\n}\n"
    },
    "mistakes": [
      "Java permits multiple interfaces, not multiple direct class superclasses."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Photo / Music",
      "solution": "interface Camera { void photo(); }\ninterface Player { void play(); }\nclass Phone implements Camera, Player { public void photo() { System.out.println(\"Photo\"); } public void play() { System.out.println(\"Music\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Camera c = new Phone(); c.photo(); Player p = new Phone(); p.play();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can one class implement two interfaces?",
        "o": [
          "No",
          "None of these",
          "Yes"
        ],
        "a": 2,
        "why": "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Photo\nMusic",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Photo\nMusic",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Multiple Interface Implementation from memory.",
      "answer": "class Phone implements Camera, Player { /* implement methods */ }"
    },
    "recap": [
      "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override.",
      "Java permits multiple interfaces, not multiple direct class superclasses."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l8": {
    "objectives": [
      "Explain Abstract Class vs Interface",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods.",
    "why": "Choose a base class for shared state and an interface for a capability.",
    "syntax": "interface Tool { default int size() { return 1; } static int version() { return 8; } }",
    "breakdown": [
      [
        "interface Tool { default int size() { return 1; } static int version() { return 8; } }",
        "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Tool { default int size() { return 1; } static int version() { return 8; } }\nabstract class Base { final String name; Base(String n) { name=n; } }\nclass Pen extends Base implements Tool { Pen() { super(\"Pen\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Pen p = new Pen(); System.out.println(p.name); System.out.println(p.size());\n    }\n}\n",
    "output": "Pen\n1",
    "lines": [
      [
        "interface Tool { default int size() { return 1; } static int version() { return 8; } }",
        "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods."
      ],
      [
        "abstract class Base { final String name; Base(String n) { name=n; } }",
        "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods."
      ],
      [
        "class Pen extends Base implements Tool { Pen() { super(\"Pen\"); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Pen p = new Pen(); System.out.println(p.name); System.out.println(p.size());",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 8 / 1",
      "code": "interface Tool { default int size() { return 1; } static int version() { return 8; } }\nabstract class Base { final String name; Base(String n) { name=n; } }\nclass Pen extends Base implements Tool { Pen() { super(\"Pen\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Tool.version()); System.out.println(new Pen().size());\n    }\n}\n"
    },
    "mistakes": [
      "Call static interface methods through the interface name, not the implementing object."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 8 / 1",
      "solution": "interface Tool { default int size() { return 1; } static int version() { return 8; } }\nabstract class Base { final String name; Base(String n) { name=n; } }\nclass Pen extends Base implements Tool { Pen() { super(\"Pen\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Tool.version()); System.out.println(new Pen().size());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which can declare a constructor?",
        "o": [
          "None of these",
          "Abstract class",
          "Interface"
        ],
        "a": 1,
        "why": "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Pen\n1",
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
          "8\n1"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Abstract Class vs Interface from memory.",
      "answer": "interface Tool { default int size() { return 1; } static int version() { return 8; } }"
    },
    "recap": [
      "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods.",
      "Call static interface methods through the interface name, not the implementing object."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m16-l9": {
    "objectives": [
      "Explain Real-World Abstraction",
      "Identify the contract and implementation",
      "Trace and write a Java 8 example"
    ],
    "intro": "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices.",
    "why": "A checkout can accept cash or card without rewriting its checkout logic.",
    "syntax": "static void checkout(Payment p) { p.pay(); }",
    "breakdown": [
      [
        "static void checkout(Payment p) { p.pay(); }",
        "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices."
      ],
      [
        "Concrete class",
        "Provides implementations for required abstract methods."
      ],
      [
        "Reference type",
        "Controls which members can be called; overridden instance methods dispatch at runtime."
      ]
    ],
    "example": "interface Payment { void pay(); }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash accepted\"); } }\nclass Card implements Payment { public void pay() { System.out.println(\"Card accepted\"); } }\nclass Checkout { static void checkout(Payment p) { p.pay(); } }\npublic class Example {\n    public static void main(String[] args) {\n        Checkout.checkout(new Cash());\n    }\n}\n",
    "output": "Cash accepted",
    "lines": [
      [
        "interface Payment { void pay(); }",
        "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices."
      ],
      [
        "class Cash implements Payment { public void pay() { System.out.println(\"Cash accepted\"); } }",
        "Provides the concrete implementation of the declared contract."
      ],
      [
        "class Card implements Payment { public void pay() { System.out.println(\"Card accepted\"); } }",
        "Provides the concrete implementation of the declared contract."
      ],
      [
        "class Checkout { static void checkout(Payment p) { p.pay(); } }",
        "Provides the concrete implementation of the declared contract."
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
        "Checkout.checkout(new Cash());",
        "Creates or uses the concrete object through its declared type and produces the output."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Cash accepted / Card accepted",
      "code": "interface Payment { void pay(); }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash accepted\"); } }\nclass Card implements Payment { public void pay() { System.out.println(\"Card accepted\"); } }\nclass Checkout { static void checkout(Payment p) { p.pay(); } }\npublic class Example {\n    public static void main(String[] args) {\n        Checkout.checkout(new Cash()); Checkout.checkout(new Card());\n    }\n}\n"
    },
    "mistakes": [
      "Do not hard-code a specific payment class when the contract is sufficient."
    ],
    "guided": {
      "task": "Predict the output, then identify the contract and concrete implementation.",
      "hints": [
        "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: Cash accepted / Card accepted",
      "solution": "interface Payment { void pay(); }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash accepted\"); } }\nclass Card implements Payment { public void pay() { System.out.println(\"Card accepted\"); } }\nclass Checkout { static void checkout(Payment p) { p.pay(); } }\npublic class Example {\n    public static void main(String[] args) {\n        Checkout.checkout(new Cash()); Checkout.checkout(new Card());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What type should checkout accept?",
        "o": [
          "Payment interface",
          "Only Cash",
          "None of these"
        ],
        "a": 0,
        "why": "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Cash accepted"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Cash accepted\nCard accepted",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Real-World Abstraction from memory.",
      "answer": "static void checkout(Payment p) { p.pay(); }"
    },
    "recap": [
      "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices.",
      "Do not hard-code a specific payment class when the contract is sufficient."
    ],
    "mastery": [
      "I can explain the contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[16] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Abstract animal",
      "task": "Create an abstract Animal and concrete Dog. Expected output: Bark",
      "hint": "Override sound().",
      "solution": "abstract class Animal { abstract void sound(); }\nclass Dog extends Animal { void sound(){System.out.println(\"Bark\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new Dog().sound();\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Rectangle area",
      "task": "Implement area for a rectangle of width 3 and height 5. Expected output: 15",
      "hint": "Return width times height.",
      "solution": "abstract class Shape { abstract int area(); }\nclass Rectangle extends Shape { int area(){return 3*5;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Rectangle().area());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Vehicle contract",
      "task": "Implement a vehicle interface. Expected output: Pedal",
      "hint": "Use a public method.",
      "solution": "interface Vehicle { void move(); }\nclass Bike implements Vehicle { public void move(){System.out.println(\"Pedal\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new Bike().move();\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Default method",
      "task": "Call an inherited default method. Expected output: Guest",
      "hint": "Use default with a body.",
      "solution": "interface Named { default String name(){return \"Guest\";} }\nclass User implements Named {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new User().name());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Static method",
      "task": "Call a static interface utility. Expected output: 12",
      "hint": "Use the interface name.",
      "solution": "interface Calc { static int twice(int n){return n*2;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Calc.twice(6));\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Two capabilities",
      "task": "Implement two interfaces in one class. Expected output: Photo / Music",
      "hint": "Separate interface names with a comma.",
      "solution": "interface Camera { void photo(); }\ninterface Player { void play(); }\nclass Phone implements Camera, Player { public void photo() { System.out.println(\"Photo\"); } public void play() { System.out.println(\"Music\"); } }\npublic class Example {\n    public static void main(String[] args) {\n        Phone p = new Phone(); p.photo(); p.play();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Abstract instantiation error",
      "task": "Demonstrate why an abstract class cannot be instantiated. Expected compiler error: abstract; cannot be instantiated",
      "hint": "Try new Shape().",
      "solution": "abstract class Shape {}\npublic class Example {\n    public static void main(String[] args) {\n        new Shape();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Missing implementation",
      "task": "Demonstrate a concrete class missing an interface method. Expected compiler error: does not override abstract method",
      "hint": "A concrete class must implement run().",
      "solution": "interface Task { void run(); }\nclass Job implements Task {}\npublic class Example {\n    public static void main(String[] args) {\n        \n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Visibility error",
      "task": "Demonstrate an implementation without public. Expected compiler error: weaker access privileges",
      "hint": "Interface methods are public.",
      "solution": "interface Task { void run(); }\nclass Job implements Task { void run() {} }\npublic class Example {\n    public static void main(String[] args) {\n        \n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Shared constructor",
      "task": "Initialize a base class field via super. Expected output: Bus",
      "hint": "Call super in the child constructor.",
      "solution": "abstract class Vehicle { final String name; Vehicle(String n){name=n;} }\nclass Bus extends Vehicle { Bus(){super(\"Bus\");} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Bus().name);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Resolve default conflict",
      "task": "Implement two conflicting defaults and explicitly call both. Expected output: AB",
      "hint": "Use A.super and B.super.",
      "solution": "interface A { default String label(){return \"A\";} }\ninterface B { default String label(){return \"B\";} }\nclass Both implements A,B { public String label(){return A.super.label()+B.super.label();} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Both().label());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Unresolved default conflict",
      "task": "Demonstrate conflicting defaults without an override. Expected compiler error: inherits unrelated defaults",
      "hint": "Both interfaces define the same signature.",
      "solution": "interface A { default void run(){} }\ninterface B { default void run(){} }\nclass Both implements A,B {}\npublic class Example {\n    public static void main(String[] args) {\n        \n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Payment system",
      "task": "Process two payment implementations through one interface and loop. Expected output: Cash accepted / Card accepted",
      "hint": "Use a Payment array.",
      "solution": "interface Payment { void pay(); }\nclass Cash implements Payment { public void pay() { System.out.println(\"Cash accepted\"); } }\nclass Card implements Payment { public void pay() { System.out.println(\"Card accepted\"); } }\nclass Checkout { static void checkout(Payment p) { p.pay(); } }\npublic class Example {\n    public static void main(String[] args) {\n        Payment[] payments = {new Cash(), new Card()}; for (Payment p : payments) Checkout.checkout(p);\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "What does abstraction emphasize?",
      "o": [
        "Every internal implementation detail",
        "None of these",
        "What an operation does"
      ],
      "a": 2,
      "why": "Abstraction exposes what an operation does while hiding unnecessary implementation details."
    },
    {
      "q": "Can an abstract class have a constructor?",
      "o": [
        "None of these",
        "Yes",
        "No"
      ],
      "a": 1,
      "why": "An abstract class cannot be instantiated directly. It can contain constructors, fields, concrete methods and abstract methods."
    },
    {
      "q": "What ends an abstract method declaration?",
      "o": [
        "A semicolon",
        "An empty method body",
        "None of these"
      ],
      "a": 0,
      "why": "An abstract method declares a signature without a body. A concrete subclass must implement inherited abstract methods."
    },
    {
      "q": "Can an abstract class have only concrete methods?",
      "o": [
        "No",
        "None of these",
        "Yes"
      ],
      "a": 2,
      "why": "The abstract modifier marks an incomplete class or method. An abstract class may have no abstract methods."
    },
    {
      "q": "What are interface fields implicitly?",
      "o": [
        "None of these",
        "public static final",
        "private instance fields"
      ],
      "a": 1,
      "why": "An interface defines a contract. In Java 8 it can contain abstract, default and static methods; fields are public static final."
    },
    {
      "q": "Which keyword connects a class to an interface?",
      "o": [
        "implements",
        "extends",
        "None of these"
      ],
      "a": 0,
      "why": "A class uses implements to promise an interface contract. A concrete class must implement its abstract methods publicly."
    },
    {
      "q": "Can one class implement two interfaces?",
      "o": [
        "No",
        "None of these",
        "Yes"
      ],
      "a": 2,
      "why": "A class may implement multiple interfaces separated by commas. Conflicting unrelated default methods require an explicit override."
    },
    {
      "q": "Which can declare a constructor?",
      "o": [
        "None of these",
        "Abstract class",
        "Interface"
      ],
      "a": 1,
      "why": "An abstract class can hold per-object state and constructors. An interface has no instance fields or constructors, but Java 8 supports default and static methods."
    },
    {
      "q": "What type should checkout accept?",
      "o": [
        "Payment interface",
        "Only Cash",
        "None of these"
      ],
      "a": 0,
      "why": "A program can depend on an interface instead of a specific implementation. This separates the caller from implementation choices."
    },
    {
      "q": "How can a class resolve conflicting unrelated default methods?",
      "o": [
        "None of these",
        "Override the method",
        "Ignore both defaults"
      ],
      "a": 1,
      "why": "An explicit override resolves the conflict."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for Abstract Classes from memory.",
      "answer": "abstract class Shape { abstract int area(); }"
    },
    {
      "prompt": "Write the syntax for Abstract Methods from memory.",
      "answer": "abstract void start();"
    },
    {
      "prompt": "Write the syntax for Interfaces from memory.",
      "answer": "interface Printable { void print(); }"
    },
    {
      "prompt": "Write the syntax for Multiple Interface Implementation from memory.",
      "answer": "class Phone implements Camera, Player { /* implement methods */ }"
    },
    {
      "prompt": "Write the syntax for Abstract Class vs Interface from memory.",
      "answer": "interface Tool { default int size() { return 1; } static int version() { return 8; } }"
    }
  ]
};
