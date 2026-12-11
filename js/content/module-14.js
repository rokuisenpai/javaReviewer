window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m14-l1": {
    "objectives": [
      "Explain Introduction to Polymorphism",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object.",
    "why": "Use this concept to reason about reusable class contracts and method calls. Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object.",
    "syntax": "Animal a = new Dog();",
    "breakdown": [
      [
        "Animal a = new Dog();",
        "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); System.out.println(a.sound());\n    }\n}\n",
    "output": "Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Animal a=new Dog(); System.out.println(a.sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Meow. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); System.out.println(a.sound());\n    }\n}\n"
    },
    "mistakes": [
      "A parent reference does not expose every child-specific method."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Meow.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); System.out.println(a.sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which type determines an overridden method implementation?",
        "o": [
          "Variable name",
          "File name",
          "Actual object type"
        ],
        "a": 2,
        "why": "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Bark",
          "Compilation error"
        ],
        "a": 1,
        "why": "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Meow",
          "Bark",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Introduction to Polymorphism.",
      "answer": "Animal a = new Dog();"
    },
    "recap": [
      "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object.",
      "A parent reference does not expose every child-specific method."
    ],
    "mastery": [
      "I can explain Introduction to Polymorphism",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l2": {
    "objectives": [
      "Explain Compile-Time Polymorphism",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "The compiler chooses an overload using declared argument types and applicable conversions.",
    "why": "Use this concept to reason about reusable class contracts and method calls. The compiler chooses an overload using declared argument types and applicable conversions.",
    "syntax": "int add(int a, int b)",
    "breakdown": [
      [
        "int add(int a, int b)",
        "The compiler chooses an overload using declared argument types and applicable conversions."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Calc().add(2,3));\n    }\n}\n",
    "output": "5",
    "lines": [
      [
        "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }",
        "The compiler chooses an overload using declared argument types and applicable conversions."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "System.out.println(new Calc().add(2,3));",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: 5.5. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Calc().add(2.5,3.0));\n    }\n}\n"
    },
    "mistakes": [
      "Return type alone cannot distinguish overloads."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "The compiler chooses an overload using declared argument types and applicable conversions.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce 5.5.",
      "solution": "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Calc().add(2.5,3.0));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When is overload selection performed?",
        "o": [
          "After execution",
          "Compile time",
          "Runtime only"
        ],
        "a": 1,
        "why": "The compiler chooses an overload using declared argument types and applicable conversions."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "5",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "The compiler chooses an overload using declared argument types and applicable conversions."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "5",
          "Compilation error",
          "5.5"
        ],
        "a": 2,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Compile-Time Polymorphism.",
      "answer": "int add(int a, int b)"
    },
    "recap": [
      "The compiler chooses an overload using declared argument types and applicable conversions.",
      "Return type alone cannot distinguish overloads."
    ],
    "mastery": [
      "I can explain Compile-Time Polymorphism",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l3": {
    "objectives": [
      "Explain Method Overloading",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "Overloads share a name but differ in parameter lists. Different arity is one way to overload.",
    "why": "Use this concept to reason about reusable class contracts and method calls. Overloads share a name but differ in parameter lists. Different arity is one way to overload.",
    "syntax": "void show(int n) {}\nvoid show(String s) {}",
    "breakdown": [
      [
        "void show(int n) {}\nvoid show(String s) {}",
        "Overloads share a name but differ in parameter lists. Different arity is one way to overload."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Printer { void show(int n){System.out.println(n*2);} void show(String s){System.out.println(s);} }\npublic class Example {\n    public static void main(String[] args) {\n        new Printer().show(4);\n    }\n}\n",
    "output": "8",
    "lines": [
      [
        "class Printer { void show(int n){System.out.println(n*2);} void show(String s){System.out.println(s);} }",
        "Overloads share a name but differ in parameter lists. Different arity is one way to overload."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "new Printer().show(4);",
        "Closes the block."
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
      "text": "Try the modified program. Expected output: Java. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Printer { void show(int n){System.out.println(n*2);} void show(String s){System.out.println(s);} }\npublic class Example {\n    public static void main(String[] args) {\n        new Printer().show(\"Java\");\n    }\n}\n"
    },
    "mistakes": [
      "Changing parameter names does not create an overload."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "Overloads share a name but differ in parameter lists. Different arity is one way to overload.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Java.",
      "solution": "class Printer { void show(int n){System.out.println(n*2);} void show(String s){System.out.println(s);} }\npublic class Example {\n    public static void main(String[] args) {\n        new Printer().show(\"Java\");\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What must differ between overloads?",
        "o": [
          "Parameter lists",
          "Only return type",
          "Only parameter names"
        ],
        "a": 0,
        "why": "Overloads share a name but differ in parameter lists. Different arity is one way to overload."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "8"
        ],
        "a": 2,
        "why": "Overloads share a name but differ in parameter lists. Different arity is one way to overload."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "Java",
          "8"
        ],
        "a": 1,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Method Overloading.",
      "answer": "void show(int n) {}\nvoid show(String s) {}"
    },
    "recap": [
      "Overloads share a name but differ in parameter lists. Different arity is one way to overload.",
      "Changing parameter names does not create an overload."
    ],
    "mastery": [
      "I can explain Method Overloading",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l4": {
    "objectives": [
      "Explain Runtime Polymorphism",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent.",
    "why": "Use this concept to reason about reusable class contracts and method calls. An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent.",
    "syntax": "Animal a = new Cat();\na.sound();",
    "breakdown": [
      [
        "Animal a = new Cat();\na.sound();",
        "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); System.out.println(a.sound());\n    }\n}\n",
    "output": "Meow",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Animal a=new Cat(); System.out.println(a.sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Bark. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); System.out.println(a.sound());\n    }\n}\n"
    },
    "mistakes": [
      "Static methods are hidden, not dynamically overridden."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Bark.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); System.out.println(a.sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which sound runs for Animal a = new Cat()?",
        "o": [
          "Animal sound always",
          "Both sounds",
          "Cat sound"
        ],
        "a": 2,
        "why": "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Meow",
          "Compilation error"
        ],
        "a": 1,
        "why": "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Bark",
          "Meow",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Runtime Polymorphism.",
      "answer": "Animal a = new Cat();\na.sound();"
    },
    "recap": [
      "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent.",
      "Static methods are hidden, not dynamically overridden."
    ],
    "mastery": [
      "I can explain Runtime Polymorphism",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l5": {
    "objectives": [
      "Explain Method Overriding",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship.",
    "why": "Use this concept to reason about reusable class contracts and method calls. A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship.",
    "syntax": "@Override String sound(){return \"Bark\";}",
    "breakdown": [
      [
        "@Override String sound(){return \"Bark\";}",
        "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().sound());\n    }\n}\n",
    "output": "Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "System.out.println(new Dog().sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Meow. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().sound());\n    }\n}\n"
    },
    "mistakes": [
      "An override cannot reduce access or override a final method."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Meow.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does @Override help detect?",
        "o": [
          "Missing imports only",
          "Incorrect override signatures",
          "All runtime errors"
        ],
        "a": 1,
        "why": "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Bark",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Bark",
          "Compilation error",
          "Meow"
        ],
        "a": 2,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Method Overriding.",
      "answer": "@Override String sound(){return \"Bark\";}"
    },
    "recap": [
      "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship.",
      "An override cannot reduce access or override a final method."
    ],
    "mastery": [
      "I can explain Method Overriding",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l6": {
    "objectives": [
      "Explain Dynamic Method Dispatch",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "A loop can call the same instance method on different objects. Java selects each override at runtime.",
    "why": "Use this concept to reason about reusable class contracts and method calls. A loop can call the same instance method on different objects. Java selects each override at runtime.",
    "syntax": "for (Animal a : animals) a.sound();",
    "breakdown": [
      [
        "for (Animal a : animals) a.sound();",
        "A loop can call the same instance method on different objects. Java selects each override at runtime."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal[] animals={new Dog(),new Cat()}; for(Animal a:animals) System.out.println(a.sound());\n    }\n}\n",
    "output": "Bark\nMeow",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "A loop can call the same instance method on different objects. Java selects each override at runtime."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "A loop can call the same instance method on different objects. Java selects each override at runtime."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "A loop can call the same instance method on different objects. Java selects each override at runtime."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Animal[] animals={new Dog(),new Cat()}; for(Animal a:animals) System.out.println(a.sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Meow\nBark. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal[] animals={new Cat(),new Dog()}; for(Animal a:animals) System.out.println(a.sound());\n    }\n}\n"
    },
    "mistakes": [
      "Fields do not use dynamic method dispatch."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "A loop can call the same instance method on different objects. Java selects each override at runtime.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Meow\nBark.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal[] animals={new Cat(),new Dog()}; for(Animal a:animals) System.out.println(a.sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does each array element have to be the same concrete class?",
        "o": [
          "No",
          "Yes",
          "Only Dog"
        ],
        "a": 0,
        "why": "A loop can call the same instance method on different objects. Java selects each override at runtime."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "Bark\nMeow"
        ],
        "a": 2,
        "why": "A loop can call the same instance method on different objects. Java selects each override at runtime."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "Meow\nBark",
          "Bark\nMeow"
        ],
        "a": 1,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Dynamic Method Dispatch.",
      "answer": "for (Animal a : animals) a.sound();"
    },
    "recap": [
      "A loop can call the same instance method on different objects. Java selects each override at runtime.",
      "Fields do not use dynamic method dispatch."
    ],
    "mastery": [
      "I can explain Dynamic Method Dispatch",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l7": {
    "objectives": [
      "Explain Upcasting",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself.",
    "why": "Use this concept to reason about reusable class contracts and method calls. Converting a child reference to a parent reference is implicit and safe. It does not change the object itself.",
    "syntax": "Animal a = new Dog();",
    "breakdown": [
      [
        "Animal a = new Dog();",
        "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Dog d=new Dog(); Animal a=d; System.out.println(a.sound());\n    }\n}\n",
    "output": "Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Dog d=new Dog(); Animal a=d; System.out.println(a.sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Meow. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Cat c=new Cat(); Animal a=c; System.out.println(a.sound());\n    }\n}\n"
    },
    "mistakes": [
      "The reference type limits accessible members."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Meow.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Cat c=new Cat(); Animal a=c; System.out.println(a.sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does upcasting create a new object?",
        "o": [
          "Yes",
          "Only for arrays",
          "No"
        ],
        "a": 2,
        "why": "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "Bark",
          "Compilation error"
        ],
        "a": 1,
        "why": "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Meow",
          "Bark",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Upcasting.",
      "answer": "Animal a = new Dog();"
    },
    "recap": [
      "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself.",
      "The reference type limits accessible members."
    ],
    "mastery": [
      "I can explain Upcasting",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l8": {
    "objectives": [
      "Explain Downcasting",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException.",
    "why": "Use this concept to reason about reusable class contracts and method calls. An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException.",
    "syntax": "Dog d = (Dog) a;",
    "breakdown": [
      [
        "Dog d = (Dog) a;",
        "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); Dog d=(Dog)a; System.out.println(d.sound());\n    }\n}\n",
    "output": "Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Animal a=new Dog(); Dog d=(Dog)a; System.out.println(d.sound());",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: Meow. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); Cat c=(Cat)a; System.out.println(c.sound());\n    }\n}\n"
    },
    "mistakes": [
      "A cast never transforms the actual object."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce Meow.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); Cat c=(Cat)a; System.out.println(c.sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What happens when an Animal reference to a Cat is cast to Dog?",
        "o": [
          "Always a compile error",
          "ClassCastException",
          "It becomes a Dog"
        ],
        "a": 1,
        "why": "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Bark",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Bark",
          "Compilation error",
          "Meow"
        ],
        "a": 2,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Downcasting.",
      "answer": "Dog d = (Dog) a;"
    },
    "recap": [
      "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException.",
      "A cast never transforms the actual object."
    ],
    "mastery": [
      "I can explain Downcasting",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l9": {
    "objectives": [
      "Explain instanceof Operator",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast.",
    "why": "Use this concept to reason about reusable class contracts and method calls. instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast.",
    "syntax": "if (a instanceof Dog) { Dog d = (Dog) a; }",
    "breakdown": [
      [
        "if (a instanceof Dog) { Dog d = (Dog) a; }",
        "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); System.out.println(a instanceof Dog);\n    }\n}\n",
    "output": "true",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      ],
      [
        "class Cat extends Animal { @Override String sound(){return \"Meow\";} }",
        "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Animal a=new Dog(); System.out.println(a instanceof Dog);",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: false. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=null; System.out.println(a instanceof Dog);\n    }\n}\n"
    },
    "mistakes": [
      "Java 8 does not support pattern variables in instanceof."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce false.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=null; System.out.println(a instanceof Dog);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does null instanceof Dog return?",
        "o": [
          "false",
          "true",
          "NullPointerException"
        ],
        "a": 0,
        "why": "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "Compilation error",
          "No output",
          "true"
        ],
        "a": 2,
        "why": "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "Compilation error",
          "false",
          "true"
        ],
        "a": 1,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for instanceof Operator.",
      "answer": "if (a instanceof Dog) { Dog d = (Dog) a; }"
    },
    "recap": [
      "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast.",
      "Java 8 does not support pattern variables in instanceof."
    ],
    "mastery": [
      "I can explain instanceof Operator",
      "I can predict the result",
      "I can write and test the program."
    ]
  },
  "m14-l10": {
    "objectives": [
      "Explain Polymorphism Through Inheritance",
      "Predict method selection or cast behavior",
      "Write a Java 8 program"
    ],
    "intro": "A common parent contract allows callers to work with many subclasses without hardcoding each implementation.",
    "why": "Use this concept to reason about reusable class contracts and method calls. A common parent contract allows callers to work with many subclasses without hardcoding each implementation.",
    "syntax": "Shape s = new Square();",
    "breakdown": [
      [
        "Shape s = new Square();",
        "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      ],
      [
        "Reference type",
        "Determines which members are accessible and participates in overload resolution."
      ],
      [
        "Actual object type",
        "Determines overridden instance method dispatch and runtime cast compatibility."
      ]
    ],
    "example": "class Shape { int area(){return 0;} }\nclass Square extends Shape { @Override int area(){return 9;} }\nclass Rectangle extends Shape { @Override int area(){return 12;} }\npublic class Example {\n    public static void main(String[] args) {\n        Shape[] shapes={new Square(),new Rectangle()}; int total=0; for(Shape s:shapes) total+=s.area(); System.out.println(total);\n    }\n}\n",
    "output": "21",
    "lines": [
      [
        "class Shape { int area(){return 0;} }",
        "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      ],
      [
        "class Square extends Shape { @Override int area(){return 9;} }",
        "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      ],
      [
        "class Rectangle extends Shape { @Override int area(){return 12;} }",
        "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point called by the JVM."
      ],
      [
        "Shape[] shapes={new Square(),new Rectangle()}; int total=0; for(Shape s:shapes) total+=s.area(); System.out.println(total);",
        "Evaluates the calls and prints the result; trace declared types before runtime object types."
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
      "text": "Try the modified program. Expected output: 18. Save as Example.java, compile with javac Example.java, then run java Example.",
      "code": "class Shape { int area(){return 0;} }\nclass Square extends Shape { @Override int area(){return 9;} }\nclass Rectangle extends Shape { @Override int area(){return 12;} }\npublic class Example {\n    public static void main(String[] args) {\n        Shape[] shapes={new Square(),new Square()}; int total=0; for(Shape s:shapes) total+=s.area(); System.out.println(total);\n    }\n}\n"
    },
    "mistakes": [
      "Use a meaningful common method contract."
    ],
    "guided": {
      "task": "Predict the output before running the basic example.",
      "hints": [
        "A common parent contract allows callers to work with many subclasses without hardcoding each implementation.",
        "Identify the declared types and actual objects."
      ]
    },
    "independent": {
      "task": "Write the practical example from memory to produce 18.",
      "solution": "class Shape { int area(){return 0;} }\nclass Square extends Shape { @Override int area(){return 9;} }\nclass Rectangle extends Shape { @Override int area(){return 12;} }\npublic class Example {\n    public static void main(String[] args) {\n        Shape[] shapes={new Square(),new Square()}; int total=0; for(Shape s:shapes) total+=s.area(); System.out.println(total);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Why use a Shape array?",
        "o": [
          "It removes all overrides",
          "It forces identical areas",
          "It accepts compatible subclasses"
        ],
        "a": 2,
        "why": "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      },
      {
        "q": "Predict the basic example output.",
        "o": [
          "No output",
          "21",
          "Compilation error"
        ],
        "a": 1,
        "why": "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
      },
      {
        "q": "Predict the practical example output.",
        "o": [
          "18",
          "21",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the argument types and actual objects in the modified program."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax for Polymorphism Through Inheritance.",
      "answer": "Shape s = new Square();"
    },
    "recap": [
      "A common parent contract allows callers to work with many subclasses without hardcoding each implementation.",
      "Use a meaningful common method contract."
    ],
    "mastery": [
      "I can explain Polymorphism Through Inheritance",
      "I can predict the result",
      "I can write and test the program."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[14] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Animal dispatch",
      "task": "Write a program demonstrating animal dispatch. Expected output: Bark. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); System.out.println(a.sound());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Integer overload",
      "task": "Write a program demonstrating integer overload. Expected output: 13. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Calc().add(6,7));\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Decimal overload",
      "task": "Write a program demonstrating decimal overload. Expected output: 3.5. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Calc { int add(int a,int b){return a+b;} double add(double a,double b){return a+b;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Calc().add(1.5,2.0));\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Upcast a Cat",
      "task": "Write a program demonstrating upcast a cat. Expected output: Meow. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); System.out.println(a.sound());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Check object type",
      "task": "Write a program demonstrating check object type. Expected output: false. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); System.out.println(a instanceof Dog);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Safe downcast",
      "task": "Write a program demonstrating safe downcast. Expected output: Bark. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); if(a instanceof Dog){ Dog d=(Dog)a; System.out.println(d.sound()); }\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Return-only overload error (intentional failure)",
      "task": "Reproduce and explain the expected compile failure: already defined. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class A { int f(){return 1;} double f(){return 2;} }\npublic class Example {\n    public static void main(String[] args) {\n        new A();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Child-only member error (intentional failure)",
      "task": "Reproduce and explain the expected compile failure: cannot find symbol. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Dog(); a.fetch();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid downcast (intentional failure)",
      "task": "Reproduce and explain the expected runtime failure: ClassCastException. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        Animal a=new Cat(); Dog d=(Dog)a; System.out.println(d.sound());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Incorrect override signature (intentional failure)",
      "task": "Reproduce and explain the expected compile failure: does not override. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class A { void f(int n){} } class B extends A { @Override void f(double n){} }\npublic class Example {\n    public static void main(String[] args) {\n        new B();\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Employee payroll",
      "task": "Write a program demonstrating employee payroll. Expected output: 250. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Employee { int pay(){return 100;} } class Manager extends Employee { @Override int pay(){return 150;} }\npublic class Example {\n    public static void main(String[] args) {\n        int total=0; for(Employee e:new Employee[]{new Employee(),new Manager()}) total+=e.pay(); System.out.println(total);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Shape total",
      "task": "Write a program demonstrating shape total. Expected output: 36. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class Shape { int area(){return 0;} } class Square extends Shape { @Override int area(){return 16;} } class Rectangle extends Shape { @Override int area(){return 20;} }\npublic class Example {\n    public static void main(String[] args) {\n        int total=0; for(Shape s:new Shape[]{new Square(),new Rectangle()}) total+=s.area(); System.out.println(total);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Overload then override",
      "task": "Write a program demonstrating overload then override. Expected output: B Object\nB String. Save as Example.java.",
      "hint": "Trace declared types, applicable overloads, actual objects and cast compatibility.",
      "solution": "class A { String f(Object o){return \"A\";} } class B extends A { @Override String f(Object o){return \"B Object\";} String f(String s){return \"B String\";} }\npublic class Example {\n    public static void main(String[] args) {\n        A a=new B(); System.out.println(a.f(\"x\")); System.out.println(((B)a).f(\"x\"));\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "Which type determines an overridden method implementation?",
      "o": [
        "Variable name",
        "File name",
        "Actual object type"
      ],
      "a": 2,
      "why": "Polymorphism lets one parent reference type represent different child objects. Overridden instance methods respond according to the actual object."
    },
    {
      "q": "When is overload selection performed?",
      "o": [
        "After execution",
        "Compile time",
        "Runtime only"
      ],
      "a": 1,
      "why": "The compiler chooses an overload using declared argument types and applicable conversions."
    },
    {
      "q": "What must differ between overloads?",
      "o": [
        "Parameter lists",
        "Only return type",
        "Only parameter names"
      ],
      "a": 0,
      "why": "Overloads share a name but differ in parameter lists. Different arity is one way to overload."
    },
    {
      "q": "Which sound runs for Animal a = new Cat()?",
      "o": [
        "Animal sound always",
        "Both sounds",
        "Cat sound"
      ],
      "a": 2,
      "why": "An overridden instance method is dispatched to the implementation of the actual object, even when the reference is declared as its parent."
    },
    {
      "q": "What does @Override help detect?",
      "o": [
        "Missing imports only",
        "Incorrect override signatures",
        "All runtime errors"
      ],
      "a": 1,
      "why": "A subclass overrides an inherited instance method using the same signature and compatible return type. @Override asks the compiler to check the relationship."
    },
    {
      "q": "Does each array element have to be the same concrete class?",
      "o": [
        "No",
        "Yes",
        "Only Dog"
      ],
      "a": 0,
      "why": "A loop can call the same instance method on different objects. Java selects each override at runtime."
    },
    {
      "q": "Does upcasting create a new object?",
      "o": [
        "Yes",
        "Only for arrays",
        "No"
      ],
      "a": 2,
      "why": "Converting a child reference to a parent reference is implicit and safe. It does not change the object itself."
    },
    {
      "q": "What happens when an Animal reference to a Cat is cast to Dog?",
      "o": [
        "Always a compile error",
        "ClassCastException",
        "It becomes a Dog"
      ],
      "a": 1,
      "why": "An explicit cast can recover a child reference when the actual object is compatible. An incompatible non-null object causes ClassCastException."
    },
    {
      "q": "What does null instanceof Dog return?",
      "o": [
        "false",
        "true",
        "NullPointerException"
      ],
      "a": 0,
      "why": "instanceof checks whether a non-null object is compatible with a reference type. Java 8 requires a separate explicit cast."
    },
    {
      "q": "Why use a Shape array?",
      "o": [
        "It removes all overrides",
        "It forces identical areas",
        "It accepts compatible subclasses"
      ],
      "a": 2,
      "why": "A common parent contract allows callers to work with many subclasses without hardcoding each implementation."
    }
  ],
  "drills": [
    {
      "prompt": "Recall the syntax for Compile-Time Polymorphism.",
      "answer": "int add(int a, int b)"
    },
    {
      "prompt": "Recall the syntax for Method Overriding.",
      "answer": "@Override String sound(){return \"Bark\";}"
    },
    {
      "prompt": "Recall the syntax for Upcasting.",
      "answer": "Animal a = new Dog();"
    },
    {
      "prompt": "Recall the syntax for Downcasting.",
      "answer": "Dog d = (Dog) a;"
    },
    {
      "prompt": "Recall the syntax for instanceof Operator.",
      "answer": "if (a instanceof Dog) { Dog d = (Dog) a; }"
    }
  ]
};
