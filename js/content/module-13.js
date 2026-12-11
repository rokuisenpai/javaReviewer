window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m13-l1": {
    "objectives": [
      "Explain Introduction to Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members.",
    "why": "Reuse shared behavior without copying code. Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members.",
    "syntax": "class Dog extends Animal {}",
    "breakdown": [
      [
        "class Dog extends Animal {}",
        "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String eat(){return \"Eating\";} }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().eat());\n    }\n}\n",
    "output": "Eating",
    "lines": [
      [
        "class Animal { String eat(){return \"Eating\";} }",
        "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members."
      ],
      [
        "class Dog extends Animal {}",
        "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Dog().eat());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change Eating to Resting. Expected output: Resting. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String eat(){return \"Resting\";} }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().eat());\n    }\n}\n"
    },
    "mistakes": [
      "Use composition instead when a class merely owns another object.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Resting.",
      "solution": "class Animal { String eat(){return \"Resting\";} }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().eat());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What relationship does inheritance model?",
        "o": [
          "Has-a",
          "Uses-only",
          "Is-a"
        ],
        "a": 2,
        "why": "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "No output",
          "Eating",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Resting",
          "Eating",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Inheritance as shown in the syntax section.",
      "answer": "class Dog extends Animal {}"
    },
    "recap": [
      "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members.",
      "Use composition instead when a class merely owns another object."
    ],
    "mastery": [
      "I can explain Introduction to Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l2": {
    "objectives": [
      "Explain Parent Class",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "A parent class defines shared behavior for its subclasses.",
    "why": "Reuse shared behavior without copying code. A parent class defines shared behavior for its subclasses.",
    "syntax": "class Animal { String sound(){return \"Sound\";} }",
    "breakdown": [
      [
        "class Animal { String sound(){return \"Sound\";} }",
        "A parent class defines shared behavior for its subclasses."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String sound(){return \"Sound\";} }\nclass Cat extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().sound());\n    }\n}\n",
    "output": "Sound",
    "lines": [
      [
        "class Animal { String sound(){return \"Sound\";} }",
        "A parent class defines shared behavior for its subclasses."
      ],
      [
        "class Cat extends Animal {}",
        "A parent class defines shared behavior for its subclasses."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Cat().sound());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change Sound to Noise. Expected output: Noise. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String sound(){return \"Noise\";} }\nclass Cat extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().sound());\n    }\n}\n"
    },
    "mistakes": [
      "A parent does not automatically acquire child-specific methods.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "A parent class defines shared behavior for its subclasses.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Noise.",
      "solution": "class Animal { String sound(){return \"Noise\";} }\nclass Cat extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which class is the parent of Cat?",
        "o": [
          "Example",
          "Animal",
          "Cat"
        ],
        "a": 1,
        "why": "A parent class defines shared behavior for its subclasses."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Sound",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Sound",
          "Compilation error",
          "Noise"
        ],
        "a": 2,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Parent Class as shown in the syntax section.",
      "answer": "class Animal { String sound(){return \"Sound\";} }"
    },
    "recap": [
      "A parent class defines shared behavior for its subclasses.",
      "A parent does not automatically acquire child-specific methods."
    ],
    "mastery": [
      "I can explain Parent Class",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l3": {
    "objectives": [
      "Explain Child Class",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "A child class can add its own members while reusing accessible inherited members.",
    "why": "Reuse shared behavior without copying code. A child class can add its own members while reusing accessible inherited members.",
    "syntax": "class Student extends Person { int grade=90; }",
    "breakdown": [
      [
        "class Student extends Person { int grade=90; }",
        "A child class can add its own members while reusing accessible inherited members."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Person { String name=\"Ana\"; }\nclass Student extends Person { int grade=90; }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name + \":\" + new Student().grade);\n    }\n}\n",
    "output": "Ana:90",
    "lines": [
      [
        "class Person { String name=\"Ana\"; }",
        "A child class can add its own members while reusing accessible inherited members."
      ],
      [
        "class Student extends Person { int grade=90; }",
        "A child class can add its own members while reusing accessible inherited members."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Student().name + \":\" + new Student().grade);",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change 90 to 95. Expected output: Ana:95. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Person { String name=\"Ana\"; }\nclass Student extends Person { int grade=95; }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name + \":\" + new Student().grade);\n    }\n}\n"
    },
    "mistakes": [
      "Do not redeclare a parent field merely to access it.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "A child class can add its own members while reusing accessible inherited members.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Ana:95.",
      "solution": "class Person { String name=\"Ana\"; }\nclass Student extends Person { int grade=95; }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name + \":\" + new Student().grade);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can Student add its own field?",
        "o": [
          "Yes",
          "No",
          "Only if static"
        ],
        "a": 0,
        "why": "A child class can add its own members while reusing accessible inherited members."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "No output",
          "Ana:90"
        ],
        "a": 2,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "Ana:95",
          "Ana:90"
        ],
        "a": 1,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Child Class as shown in the syntax section.",
      "answer": "class Student extends Person { int grade=90; }"
    },
    "recap": [
      "A child class can add its own members while reusing accessible inherited members.",
      "Do not redeclare a parent field merely to access it."
    ],
    "mastery": [
      "I can explain Child Class",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l4": {
    "objectives": [
      "Explain extends Keyword",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "The extends keyword names the direct superclass in a class declaration.",
    "why": "Reuse shared behavior without copying code. The extends keyword names the direct superclass in a class declaration.",
    "syntax": "class Manager extends Employee {}",
    "breakdown": [
      [
        "class Manager extends Employee {}",
        "The extends keyword names the direct superclass in a class declaration."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Employee { int salary=100; }\nclass Manager extends Employee {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Manager().salary);\n    }\n}\n",
    "output": "100",
    "lines": [
      [
        "class Employee { int salary=100; }",
        "The extends keyword names the direct superclass in a class declaration."
      ],
      [
        "class Manager extends Employee {}",
        "The extends keyword names the direct superclass in a class declaration."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Manager().salary);",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change 100 to 200. Expected output: 200. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Employee { int salary=200; }\nclass Manager extends Employee {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Manager().salary);\n    }\n}\n"
    },
    "mistakes": [
      "Use extends for a superclass, not implements.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "The extends keyword names the direct superclass in a class declaration.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce 200.",
      "solution": "class Employee { int salary=200; }\nclass Manager extends Employee {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Manager().salary);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which keyword establishes class inheritance?",
        "o": [
          "implements",
          "import",
          "extends"
        ],
        "a": 2,
        "why": "The extends keyword names the direct superclass in a class declaration."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "No output",
          "100",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "200",
          "100",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for extends Keyword as shown in the syntax section.",
      "answer": "class Manager extends Employee {}"
    },
    "recap": [
      "The extends keyword names the direct superclass in a class declaration.",
      "Use extends for a superclass, not implements."
    ],
    "mastery": [
      "I can explain extends Keyword",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l5": {
    "objectives": [
      "Explain Single Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "A Java class can directly extend only one class.",
    "why": "Reuse shared behavior without copying code. A Java class can directly extend only one class.",
    "syntax": "class Dog extends Animal {}",
    "breakdown": [
      [
        "class Dog extends Animal {}",
        "A Java class can directly extend only one class."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { int legs=4; }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().legs);\n    }\n}\n",
    "output": "4",
    "lines": [
      [
        "class Animal { int legs=4; }",
        "A Java class can directly extend only one class."
      ],
      [
        "class Dog extends Animal {}",
        "A Java class can directly extend only one class."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Dog().legs);",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change legs=4 to legs=3. Expected output: 3. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { int legs=3; }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().legs);\n    }\n}\n"
    },
    "mistakes": [
      "A comma-separated list of superclasses is invalid.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "A Java class can directly extend only one class.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce 3.",
      "solution": "class Animal { int legs=3; }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().legs);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "How many direct superclasses can a class declare?",
        "o": [
          "Unlimited",
          "One",
          "Two"
        ],
        "a": 1,
        "why": "A Java class can directly extend only one class."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "4",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "4",
          "Compilation error",
          "3"
        ],
        "a": 2,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Single Inheritance as shown in the syntax section.",
      "answer": "class Dog extends Animal {}"
    },
    "recap": [
      "A Java class can directly extend only one class.",
      "A comma-separated list of superclasses is invalid."
    ],
    "mastery": [
      "I can explain Single Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l6": {
    "objectives": [
      "Explain Multilevel Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "A subclass can inherit through a chain of ancestors.",
    "why": "Reuse shared behavior without copying code. A subclass can inherit through a chain of ancestors.",
    "syntax": "class Puppy extends Dog {}",
    "breakdown": [
      [
        "class Puppy extends Dog {}",
        "A subclass can inherit through a chain of ancestors."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String eat(){return \"Food\";} }\nclass Dog extends Animal {}\nclass Puppy extends Dog {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Puppy().eat());\n    }\n}\n",
    "output": "Food",
    "lines": [
      [
        "class Animal { String eat(){return \"Food\";} }",
        "A subclass can inherit through a chain of ancestors."
      ],
      [
        "class Dog extends Animal {}",
        "A subclass can inherit through a chain of ancestors."
      ],
      [
        "class Puppy extends Dog {}",
        "A subclass can inherit through a chain of ancestors."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Puppy().eat());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change Food to Rice. Expected output: Rice. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String eat(){return \"Rice\";} }\nclass Dog extends Animal {}\nclass Puppy extends Dog {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Puppy().eat());\n    }\n}\n"
    },
    "mistakes": [
      "Do not confuse indirect ancestors with multiple direct superclasses.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "A subclass can inherit through a chain of ancestors.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Rice.",
      "solution": "class Animal { String eat(){return \"Rice\";} }\nclass Dog extends Animal {}\nclass Puppy extends Dog {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Puppy().eat());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can Puppy inherit an accessible Animal method?",
        "o": [
          "Yes",
          "No",
          "Only if abstract"
        ],
        "a": 0,
        "why": "A subclass can inherit through a chain of ancestors."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "No output",
          "Food"
        ],
        "a": 2,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "Rice",
          "Food"
        ],
        "a": 1,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Multilevel Inheritance as shown in the syntax section.",
      "answer": "class Puppy extends Dog {}"
    },
    "recap": [
      "A subclass can inherit through a chain of ancestors.",
      "Do not confuse indirect ancestors with multiple direct superclasses."
    ],
    "mastery": [
      "I can explain Multilevel Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l7": {
    "objectives": [
      "Explain Hierarchical Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "Several classes can extend the same parent independently.",
    "why": "Reuse shared behavior without copying code. Several classes can extend the same parent independently.",
    "syntax": "class Cat extends Animal {}\nclass Dog extends Animal {}",
    "breakdown": [
      [
        "class Cat extends Animal {}\nclass Dog extends Animal {}",
        "Several classes can extend the same parent independently."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String kind=\"Pet\"; }\nclass Cat extends Animal {}\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().kind + \"/\" + new Dog().kind);\n    }\n}\n",
    "output": "Pet/Pet",
    "lines": [
      [
        "class Animal { String kind=\"Pet\"; }",
        "Several classes can extend the same parent independently."
      ],
      [
        "class Cat extends Animal {}",
        "Several classes can extend the same parent independently."
      ],
      [
        "class Dog extends Animal {}",
        "Several classes can extend the same parent independently."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Cat().kind + \"/\" + new Dog().kind);",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change \"Pet\" to \"Animal\". Expected output: Animal/Animal. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String kind=\"Animal\"; }\nclass Cat extends Animal {}\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().kind + \"/\" + new Dog().kind);\n    }\n}\n"
    },
    "mistakes": [
      "Sibling classes do not share instance field storage.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "Several classes can extend the same parent independently.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Animal/Animal.",
      "solution": "class Animal { String kind=\"Animal\"; }\nclass Cat extends Animal {}\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Cat().kind + \"/\" + new Dog().kind);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Do sibling classes inherit from each other automatically?",
        "o": [
          "Yes",
          "Only when public",
          "No"
        ],
        "a": 2,
        "why": "Several classes can extend the same parent independently."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "No output",
          "Pet/Pet",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Animal/Animal",
          "Pet/Pet",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Hierarchical Inheritance as shown in the syntax section.",
      "answer": "class Cat extends Animal {}\nclass Dog extends Animal {}"
    },
    "recap": [
      "Several classes can extend the same parent independently.",
      "Sibling classes do not share instance field storage."
    ],
    "mastery": [
      "I can explain Hierarchical Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l8": {
    "objectives": [
      "Explain super Keyword",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "super accesses an accessible superclass member; super(...) invokes a superclass constructor.",
    "why": "Reuse shared behavior without copying code. super accesses an accessible superclass member; super(...) invokes a superclass constructor.",
    "syntax": "super.sound()",
    "breakdown": [
      [
        "super.sound()",
        "super accesses an accessible superclass member; super(...) invokes a superclass constructor."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return super.sound()+\" Bark\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().sound());\n    }\n}\n",
    "output": "Animal Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "super accesses an accessible superclass member; super(...) invokes a superclass constructor."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return super.sound()+\" Bark\";} }",
        "super accesses an accessible superclass member; super(...) invokes a superclass constructor."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Dog().sound());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change  Bark to  Woof. Expected output: Animal Woof. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return super.sound()+\" Woof\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().sound());\n    }\n}\n"
    },
    "mistakes": [
      "super is not a separate object and cannot be used in static methods.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "super accesses an accessible superclass member; super(...) invokes a superclass constructor.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Animal Woof.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return super.sound()+\" Woof\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does super.sound() invoke here?",
        "o": [
          "Constructor",
          "Parent implementation",
          "Child implementation"
        ],
        "a": 1,
        "why": "super accesses an accessible superclass member; super(...) invokes a superclass constructor."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Animal Bark",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Animal Bark",
          "Compilation error",
          "Animal Woof"
        ],
        "a": 2,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for super Keyword as shown in the syntax section.",
      "answer": "super.sound()"
    },
    "recap": [
      "super accesses an accessible superclass member; super(...) invokes a superclass constructor.",
      "super is not a separate object and cannot be used in static methods."
    ],
    "mastery": [
      "I can explain super Keyword",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l9": {
    "objectives": [
      "Explain Method Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited.",
    "why": "Reuse shared behavior without copying code. Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited.",
    "syntax": "new Student().greet()",
    "breakdown": [
      [
        "new Student().greet()",
        "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Person { public String greet(){return \"Hello\";} }\nclass Student extends Person {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().greet());\n    }\n}\n",
    "output": "Hello",
    "lines": [
      [
        "class Person { public String greet(){return \"Hello\";} }",
        "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited."
      ],
      [
        "class Student extends Person {}",
        "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Student().greet());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change Hello to Welcome. Expected output: Welcome. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Person { public String greet(){return \"Welcome\";} }\nclass Student extends Person {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().greet());\n    }\n}\n"
    },
    "mistakes": [
      "Use a suitable accessible parent method rather than calling a private method.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Welcome.",
      "solution": "class Person { public String greet(){return \"Welcome\";} }\nclass Student extends Person {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().greet());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Are private parent methods inherited?",
        "o": [
          "No",
          "Yes",
          "Only by direct children"
        ],
        "a": 0,
        "why": "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "No output",
          "Hello"
        ],
        "a": 2,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "Welcome",
          "Hello"
        ],
        "a": 1,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Method Inheritance as shown in the syntax section.",
      "answer": "new Student().greet()"
    },
    "recap": [
      "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited.",
      "Use a suitable accessible parent method rather than calling a private method."
    ],
    "mastery": [
      "I can explain Method Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l10": {
    "objectives": [
      "Explain Constructor Behavior in Inheritance",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body.",
    "why": "Reuse shared behavior without copying code. Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body.",
    "syntax": "Student(){ super(); }",
    "breakdown": [
      [
        "Student(){ super(); }",
        "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Person { Person(){System.out.println(\"Parent\");} }\nclass Student extends Person { int n=init(); int init(){System.out.println(\"Field\");return 1;} Student(){super();System.out.println(\"Child\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new Student();\n    }\n}\n",
    "output": "Parent\nField\nChild",
    "lines": [
      [
        "class Person { Person(){System.out.println(\"Parent\");} }",
        "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body."
      ],
      [
        "class Student extends Person { int n=init(); int init(){System.out.println(\"Field\");return 1;} Student(){super();System.out.println(\"Child\");} }",
        "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "new Student();",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change \"Child\" to \"Student\". Expected output: Parent\nField\nStudent. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Person { Person(){System.out.println(\"Parent\");} }\nclass Student extends Person { int n=init(); int init(){System.out.println(\"Field\");return 1;} Student(){super();System.out.println(\"Student\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new Student();\n    }\n}\n"
    },
    "mistakes": [
      "In Java 8 super(...) must be first if explicitly written; implicit super() requires an accessible no-arg constructor.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Parent\nField\nStudent.",
      "solution": "class Person { Person(){System.out.println(\"Parent\");} }\nclass Student extends Person { int n=init(); int init(){System.out.println(\"Field\");return 1;} Student(){super();System.out.println(\"Student\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new Student();\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which constructor body runs first here?",
        "o": [
          "Child",
          "Neither",
          "Parent"
        ],
        "a": 2,
        "why": "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "No output",
          "Parent\nField\nChild",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Parent\nField\nStudent",
          "Parent\nField\nChild",
          "Compilation error"
        ],
        "a": 0,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Constructor Behavior in Inheritance as shown in the syntax section.",
      "answer": "Student(){ super(); }"
    },
    "recap": [
      "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body.",
      "In Java 8 super(...) must be first if explicitly written; implicit super() requires an accessible no-arg constructor."
    ],
    "mastery": [
      "I can explain Constructor Behavior in Inheritance",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l11": {
    "objectives": [
      "Explain Method Overriding",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object.",
    "why": "Reuse shared behavior without copying code. An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object.",
    "syntax": "@Override String sound(){return \"Bark\";}",
    "breakdown": [
      [
        "@Override String sound(){return \"Bark\";}",
        "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(((Animal)new Dog()).sound());\n    }\n}\n",
    "output": "Bark",
    "lines": [
      [
        "class Animal { String sound(){return \"Animal\";} }",
        "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object."
      ],
      [
        "class Dog extends Animal { @Override String sound(){return \"Bark\";} }",
        "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(((Animal)new Dog()).sound());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change Bark to Woof. Expected output: Woof. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Woof\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(((Animal)new Dog()).sound());\n    }\n}\n"
    },
    "mistakes": [
      "Do not reduce access or override final methods; static methods are hidden, not overridden.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Woof.",
      "solution": "class Animal { String sound(){return \"Animal\";} }\nclass Dog extends Animal { @Override String sound(){return \"Woof\";} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(((Animal)new Dog()).sound());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which implementation runs through an Animal reference to a Dog?",
        "o": [
          "Both automatically",
          "Dog override",
          "Always Animal"
        ],
        "a": 1,
        "why": "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Bark",
          "Compilation error",
          "No output"
        ],
        "a": 0,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Bark",
          "Compilation error",
          "Woof"
        ],
        "a": 2,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Method Overriding as shown in the syntax section.",
      "answer": "@Override String sound(){return \"Bark\";}"
    },
    "recap": [
      "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object.",
      "Do not reduce access or override final methods; static methods are hidden, not overridden."
    ],
    "mastery": [
      "I can explain Method Overriding",
      "I can predict the output",
      "I can write and compile the example."
    ]
  },
  "m13-l12": {
    "objectives": [
      "Explain Java Inheritance Limitations",
      "Predict inherited behavior",
      "Write and test a Java 8 example"
    ],
    "intro": "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces.",
    "why": "Reuse shared behavior without copying code. Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces.",
    "syntax": "class Dog extends Animal implements Pet, Trainable {}",
    "breakdown": [
      [
        "class Dog extends Animal implements Pet, Trainable {}",
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      ],
      [
        "extends",
        "Connects a subclass to its direct superclass."
      ],
      [
        "new",
        "Creates an instance; superclass initialization is part of construction."
      ]
    ],
    "example": "interface Pet { String name(); }\ninterface Trainable { int tricks(); }\nclass Animal {}\nclass Dog extends Animal implements Pet, Trainable { public String name(){return \"Max\";} public int tricks(){return 2;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().name()+\":\"+new Dog().tricks());\n    }\n}\n",
    "output": "Max:2",
    "lines": [
      [
        "interface Pet { String name(); }",
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      ],
      [
        "interface Trainable { int tricks(); }",
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      ],
      [
        "class Animal {}",
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      ],
      [
        "class Dog extends Animal implements Pet, Trainable { public String name(){return \"Max\";} public int tricks(){return 2;} }",
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Defines the program entry point."
      ],
      [
        "System.out.println(new Dog().name()+\":\"+new Dog().tricks());",
        "Creates or uses the object and observes its behavior."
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
      "text": "Change return 2 to return 3. Expected output: Max:3. Save as Example.java; compile with javac Example.java and run java Example.",
      "code": "interface Pet { String name(); }\ninterface Trainable { int tricks(); }\nclass Animal {}\nclass Dog extends Animal implements Pet, Trainable { public String name(){return \"Max\";} public int tricks(){return 3;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().name()+\":\"+new Dog().tricks());\n    }\n}\n"
    },
    "mistakes": [
      "Do not extend a final class or try to extend two classes.",
      "Do not assume private members are directly accessible from a child."
    ],
    "guided": {
      "task": "Predict the output, then compile and run Example.java.",
      "hints": [
        "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces.",
        "Trace the actual object and its superclass."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory to produce Max:3.",
      "solution": "interface Pet { String name(); }\ninterface Trainable { int tricks(); }\nclass Animal {}\nclass Dog extends Animal implements Pet, Trainable { public String name(){return \"Max\";} public int tricks(){return 3;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().name()+\":\"+new Dog().tricks());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can a class implement multiple interfaces?",
        "o": [
          "Yes",
          "No",
          "Only one"
        ],
        "a": 0,
        "why": "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "No output",
          "Max:2"
        ],
        "a": 2,
        "why": "Trace the inherited members and method calls in order."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "Compilation error",
          "Max:3",
          "Max:2"
        ],
        "a": 1,
        "why": "Trace the modified value or implementation."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Java Inheritance Limitations as shown in the syntax section.",
      "answer": "class Dog extends Animal implements Pet, Trainable {}"
    },
    "recap": [
      "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces.",
      "Do not extend a final class or try to extend two classes."
    ],
    "mastery": [
      "I can explain Java Inheritance Limitations",
      "I can predict the output",
      "I can write and compile the example."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[13] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Animal behavior",
      "task": "Write a program demonstrating animal behavior. Expected output: Eat. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class Animal { String eat(){return \"Eat\";} }\nclass Dog extends Animal {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Dog().eat());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Person and Student",
      "task": "Write a program demonstrating person and student. Expected output: Jo. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class Person { String name=\"Jo\"; }\nclass Student extends Person {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Employee and Manager",
      "task": "Write a program demonstrating employee and manager. Expected output: 600. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class Employee { int pay=500; }\nclass Manager extends Employee { int bonus=100; }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Manager().pay+new Manager().bonus);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Multilevel chain",
      "task": "Write a program demonstrating multilevel chain. Expected output: 7. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { int n=7; }\nclass B extends A {}\nclass C extends B {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new C().n);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Final class restriction (intentional error)",
      "task": "Reproduce and explain the compiler diagnostic: cannot inherit from final. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "final class A {}\nclass B extends A {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Parent constructor argument",
      "task": "Write a program demonstrating parent constructor argument. Expected output: Kim. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class Person { String name; Person(String n){name=n;} }\nclass Student extends Person { Student(){super(\"Kim\");} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student().name);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Missing super argument (intentional error)",
      "task": "Reproduce and explain the compiler diagnostic: constructor A. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { A(int n){} }\nclass B extends A {}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Override with super",
      "task": "Write a program demonstrating override with super. Expected output: 70. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { int pay(){return 50;} }\nclass B extends A { @Override int pay(){return super.pay()+20;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B().pay());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Private access restriction (intentional error)",
      "task": "Reproduce and explain the compiler diagnostic: private access. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { private int n=1; }\nclass B extends A { int get(){return n;} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B().get());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Reduced visibility (intentional error)",
      "task": "Reproduce and explain the compiler diagnostic: weaker access privileges. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { public void run(){} }\nclass B extends A { @Override void run(){} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Three-level construction",
      "task": "Write a program demonstrating three-level construction. Expected output: A\nB\nC. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { A(){System.out.println(\"A\");} }\nclass B extends A { B(){System.out.println(\"B\");} }\nclass C extends B { C(){System.out.println(\"C\");} }\npublic class Example {\n    public static void main(String[] args) {\n        new C();\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Final method restriction (intentional error)",
      "task": "Reproduce and explain the compiler diagnostic: overridden method is final. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class A { final void run(){} }\nclass B extends A { void run(){} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new B());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Dynamic dispatch across siblings",
      "task": "Write a program demonstrating dynamic dispatch across siblings. Expected output: Bark\nMeow. Save as Example.java.",
      "hint": "Identify the parent, child, accessible members and constructor or method rules.",
      "solution": "class Animal { String sound(){return \"?\";} }\nclass Dog extends Animal { @Override String sound(){return \"Bark\";} }\nclass Cat extends Animal { @Override String sound(){return \"Meow\";} }\npublic class Example {\n    public static void main(String[] args) {\n        for (Animal a : new Animal[]{new Dog(),new Cat()}) System.out.println(a.sound());\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "What relationship does inheritance model?",
      "o": [
        "Has-a",
        "Uses-only",
        "Is-a"
      ],
      "a": 2,
      "why": "Inheritance models an is-a relationship: a Dog is an Animal and can reuse accessible Animal members."
    },
    {
      "q": "Which class is the parent of Cat?",
      "o": [
        "Example",
        "Animal",
        "Cat"
      ],
      "a": 1,
      "why": "A parent class defines shared behavior for its subclasses."
    },
    {
      "q": "Can Student add its own field?",
      "o": [
        "Yes",
        "No",
        "Only if static"
      ],
      "a": 0,
      "why": "A child class can add its own members while reusing accessible inherited members."
    },
    {
      "q": "Which keyword establishes class inheritance?",
      "o": [
        "implements",
        "import",
        "extends"
      ],
      "a": 2,
      "why": "The extends keyword names the direct superclass in a class declaration."
    },
    {
      "q": "How many direct superclasses can a class declare?",
      "o": [
        "Unlimited",
        "One",
        "Two"
      ],
      "a": 1,
      "why": "A Java class can directly extend only one class."
    },
    {
      "q": "Can Puppy inherit an accessible Animal method?",
      "o": [
        "Yes",
        "No",
        "Only if abstract"
      ],
      "a": 0,
      "why": "A subclass can inherit through a chain of ancestors."
    },
    {
      "q": "Do sibling classes inherit from each other automatically?",
      "o": [
        "Yes",
        "Only when public",
        "No"
      ],
      "a": 2,
      "why": "Several classes can extend the same parent independently."
    },
    {
      "q": "What does super.sound() invoke here?",
      "o": [
        "Constructor",
        "Parent implementation",
        "Child implementation"
      ],
      "a": 1,
      "why": "super accesses an accessible superclass member; super(...) invokes a superclass constructor."
    },
    {
      "q": "Are private parent methods inherited?",
      "o": [
        "No",
        "Yes",
        "Only by direct children"
      ],
      "a": 0,
      "why": "Accessible instance methods can be inherited and called without redeclaring them. Private methods are not inherited."
    },
    {
      "q": "Which constructor body runs first here?",
      "o": [
        "Child",
        "Neither",
        "Parent"
      ],
      "a": 2,
      "why": "Constructors are not inherited. Superclass construction precedes subclass instance initializers and constructor body."
    },
    {
      "q": "Which implementation runs through an Animal reference to a Dog?",
      "o": [
        "Both automatically",
        "Dog override",
        "Always Animal"
      ],
      "a": 1,
      "why": "An overriding instance method has the same signature and a compatible return type. Runtime dispatch chooses the implementation for the actual object."
    },
    {
      "q": "Can a class implement multiple interfaces?",
      "o": [
        "Yes",
        "No",
        "Only one"
      ],
      "a": 0,
      "why": "Java prohibits multiple direct class inheritance and extending final classes. A class can implement multiple interfaces."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for extends Keyword as shown in the syntax section.",
      "answer": "class Manager extends Employee {}"
    },
    {
      "prompt": "Write the syntax for Multilevel Inheritance as shown in the syntax section.",
      "answer": "class Puppy extends Dog {}"
    },
    {
      "prompt": "Write the syntax for super Keyword as shown in the syntax section.",
      "answer": "super.sound()"
    },
    {
      "prompt": "Write the syntax for Constructor Behavior in Inheritance as shown in the syntax section.",
      "answer": "Student(){ super(); }"
    },
    {
      "prompt": "Write the syntax for Method Overriding as shown in the syntax section.",
      "answer": "@Override String sound(){return \"Bark\";}"
    }
  ]
};
