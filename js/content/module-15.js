window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m15-l1": {
    "objectives": [
      "Explain Introduction to Encapsulation",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "Encapsulation bundles state and operations in a class and controls access through its API.",
    "why": "A bank account should change its balance through operations that enforce rules.",
    "syntax": "private int balance = 0;",
    "breakdown": [
      [
        "private int balance = 0;",
        "Encapsulation bundles state and operations in a class and controls access through its API."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance;\n    public void deposit(int n) { if (n > 0) balance += n; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(20); System.out.println(a.getBalance());\n    }\n}\n",
    "output": "20",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public void deposit(int n) { if (n > 0) balance += n; }",
        "Defines the public operation and its implementation."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Account a = new Account(); a.deposit(20); System.out.println(a.getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 40",
      "code": "class Account {\nprivate int balance;\n    public void deposit(int n) { if (n > 0) balance += n; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(40); a.deposit(-5); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "mistakes": [
      "Encapsulation is not just adding getters and setters."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "Encapsulation bundles state and operations in a class and controls access through its API.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 40",
      "solution": "class Account {\nprivate int balance;\n    public void deposit(int n) { if (n > 0) balance += n; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(40); a.deposit(-5); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which operation should change a balance?",
        "o": [
          "Any external assignment",
          "None of these",
          "A validated deposit method"
        ],
        "a": 2,
        "why": "Encapsulation bundles state and operations in a class and controls access through its API."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "20",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "40",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private int balance = 0;"
    },
    "recap": [
      "Encapsulation bundles state and operations in a class and controls access through its API.",
      "Encapsulation is not just adding getters and setters."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l2": {
    "objectives": [
      "Explain Data Hiding",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "Data hiding restricts direct access to implementation details.",
    "why": "Callers can use a public operation without knowing how data is stored.",
    "syntax": "private int cents;",
    "breakdown": [
      [
        "private int cents;",
        "Data hiding restricts direct access to implementation details."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int cents = 250;\n    public int wholeUnits() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account().wholeUnits());\n    }\n}\n",
    "output": "2",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int cents = 250;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public int wholeUnits() { return cents / 100; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(new Account().wholeUnits());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 6",
      "code": "class Account {\nprivate int cents = 250;\n    public int wholeUnits() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.wholeUnits() * 3);\n    }\n}\n"
    },
    "mistakes": [
      "Private is an access rule, not encryption."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "Data hiding restricts direct access to implementation details.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 6",
      "solution": "class Account {\nprivate int cents = 250;\n    public int wholeUnits() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.wholeUnits() * 3);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does private encrypt a field?",
        "o": [
          "None of these",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "Data hiding restricts direct access to implementation details."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "2",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "6"
        ],
        "a": 2,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private int cents;"
    },
    "recap": [
      "Data hiding restricts direct access to implementation details.",
      "Private is an access rule, not encryption."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l3": {
    "objectives": [
      "Explain private Fields",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "A private field cannot be directly accessed by an unrelated class, even in the same source file.",
    "why": "Prevent callers from bypassing the class API.",
    "syntax": "private int balance;",
    "breakdown": [
      [
        "private int balance;",
        "A private field cannot be directly accessed by an unrelated class, even in the same source file."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance = 7;\n    public int read() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account().read());\n    }\n}\n",
    "output": "7",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance = 7;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public int read() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(new Account().read());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 10",
      "code": "class Account {\nprivate int balance = 7;\n    public int read() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.read() + 3);\n    }\n}\n"
    },
    "mistakes": [
      "Do not access a private field from Example directly."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "A private field cannot be directly accessed by an unrelated class, even in the same source file.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 10",
      "solution": "class Account {\nprivate int balance = 7;\n    public int read() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.read() + 3);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can an unrelated class read a private field directly?",
        "o": [
          "No",
          "Yes",
          "None of these"
        ],
        "a": 0,
        "why": "A private field cannot be directly accessed by an unrelated class, even in the same source file."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "7"
        ],
        "a": 2,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "10",
          "No output"
        ],
        "a": 1,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private int balance;"
    },
    "recap": [
      "A private field cannot be directly accessed by an unrelated class, even in the same source file.",
      "Do not access a private field from Example directly."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l4": {
    "objectives": [
      "Explain Getter Methods",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "A getter returns information about an object. It need not expose every field.",
    "why": "A read-only API can expose a value without permitting assignment.",
    "syntax": "public int getBalance() { return balance; }",
    "breakdown": [
      [
        "public int getBalance() { return balance; }",
        "A getter returns information about an object. It need not expose every field."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance = 12;\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.getBalance());\n    }\n}\n",
    "output": "12",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance = 12;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Account a = new Account(); System.out.println(a.getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 24",
      "code": "class Account {\nprivate int balance = 12;\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.getBalance() * 2);\n    }\n}\n"
    },
    "mistakes": [
      "Returning a mutable internal array directly can expose state."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "A getter returns information about an object. It need not expose every field.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 24",
      "solution": "class Account {\nprivate int balance = 12;\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.getBalance() * 2);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does a getter normally do?",
        "o": [
          "Always change a field",
          "None of these",
          "Return information"
        ],
        "a": 2,
        "why": "A getter returns information about an object. It need not expose every field."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "12",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "24",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public int getBalance() { return balance; }"
    },
    "recap": [
      "A getter returns information about an object. It need not expose every field.",
      "Returning a mutable internal array directly can expose state."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l5": {
    "objectives": [
      "Explain Setter Methods",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "A setter is a method that updates a field, often using this to distinguish the field from a parameter.",
    "why": "A setter gives the class a place to control changes.",
    "syntax": "public void setBalance(int balance) { this.balance = balance; }",
    "breakdown": [
      [
        "public void setBalance(int balance) { this.balance = balance; }",
        "A setter is a method that updates a field, often using this to distinguish the field from a parameter."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(8); System.out.println(a.getBalance());\n    }\n}\n",
    "output": "8",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public void setBalance(int balance) { this.balance = balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Account a = new Account(); a.setBalance(8); System.out.println(a.getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 19",
      "code": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(19); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "mistakes": [
      "balance = balance assigns the parameter to itself."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "A setter is a method that updates a field, often using this to distinguish the field from a parameter.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 19",
      "solution": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(19); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does this.balance refer to?",
        "o": [
          "None of these",
          "The object field",
          "The parameter"
        ],
        "a": 1,
        "why": "A setter is a method that updates a field, often using this to distinguish the field from a parameter."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "8",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "19"
        ],
        "a": 2,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public void setBalance(int balance) { this.balance = balance; }"
    },
    "recap": [
      "A setter is a method that updates a field, often using this to distinguish the field from a parameter.",
      "balance = balance assigns the parameter to itself."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l6": {
    "objectives": [
      "Explain Validation Inside Setters",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException.",
    "why": "An object should maintain its invariant, such as a nonnegative balance.",
    "syntax": "if (balance < 0) throw new IllegalArgumentException(\"Negative\");",
    "breakdown": [
      [
        "if (balance < 0) throw new IllegalArgumentException(\"Negative\");",
        "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException(\"Negative\"); this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(9); System.out.println(a.getBalance());\n    }\n}\n",
    "output": "9",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException(\"Negative\"); this.balance = balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Account a = new Account(); a.setBalance(9); System.out.println(a.getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: Negative / 9",
      "code": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException(\"Negative\"); this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(9); try { a.setBalance(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); } System.out.println(a.getBalance());\n    }\n}\n"
    },
    "mistakes": [
      "Validate before assignment, not after."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: Negative / 9",
      "solution": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException(\"Negative\"); this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(9); try { a.setBalance(-1); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); } System.out.println(a.getBalance());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "When should validation happen?",
        "o": [
          "Before assignment",
          "After storing invalid data",
          "None of these"
        ],
        "a": 0,
        "why": "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "9"
        ],
        "a": 2,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "Negative\n9",
          "No output"
        ],
        "a": 1,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "if (balance < 0) throw new IllegalArgumentException(\"Negative\");"
    },
    "recap": [
      "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException.",
      "Validate before assignment, not after."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l7": {
    "objectives": [
      "Explain Benefits of Encapsulation",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "A stable public API separates callers from internal representation.",
    "why": "Changing internal storage need not break callers if the public contract stays the same.",
    "syntax": "public int getBalance() { return cents / 100; }",
    "breakdown": [
      [
        "public int getBalance() { return cents / 100; }",
        "A stable public API separates callers from internal representation."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int cents = 500;\n    public int getBalance() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account().getBalance());\n    }\n}\n",
    "output": "5",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int cents = 500;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public int getBalance() { return cents / 100; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(new Account().getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 7",
      "code": "class Account {\nprivate int cents = 500;\n    public int getBalance() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account().getBalance() + 2);\n    }\n}\n"
    },
    "mistakes": [
      "Changing the public contract can still break callers."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "A stable public API separates callers from internal representation.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 7",
      "solution": "class Account {\nprivate int cents = 500;\n    public int getBalance() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account().getBalance() + 2);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What can a stable API hide?",
        "o": [
          "All programming errors",
          "None of these",
          "Internal representation"
        ],
        "a": 2,
        "why": "A stable public API separates callers from internal representation."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "5",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "7",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public int getBalance() { return cents / 100; }"
    },
    "recap": [
      "A stable public API separates callers from internal representation.",
      "Changing the public contract can still break callers."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l8": {
    "objectives": [
      "Explain Immutable Objects",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data.",
    "why": "Immutable values are easier to reason about and share.",
    "syntax": "private final int balance;",
    "breakdown": [
      [
        "private final int balance;",
        "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "final class Account {\nprivate final int balance;\n    public Account(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Account(15).getBalance());\n    }\n}\n",
    "output": "15",
    "lines": [
      [
        "final class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private final int balance;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public Account(int balance) { this.balance = balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "System.out.println(new Account(15).getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 15 / 25",
      "code": "final class Account {\nprivate final int balance;\n    public Account(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(15); Account b = new Account(25); System.out.println(a.getBalance()); System.out.println(b.getBalance());\n    }\n}\n"
    },
    "mistakes": [
      "A final reference alone does not make a mutable object immutable."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 15 / 25",
      "solution": "final class Account {\nprivate final int balance;\n    public Account(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(15); Account b = new Account(25); System.out.println(a.getBalance()); System.out.println(b.getBalance());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does final on an array reference freeze its elements?",
        "o": [
          "None of these",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "15",
          "Compilation error",
          "None of these"
        ],
        "a": 0,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "No output",
          "None of these",
          "15\n25"
        ],
        "a": 2,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private final int balance;"
    },
    "recap": [
      "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data.",
      "A final reference alone does not make a mutable object immutable."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  },
  "m15-l9": {
    "objectives": [
      "Explain Encapsulation Best Practices",
      "Trace object state",
      "Write a Java 8 example"
    ],
    "intro": "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals.",
    "why": "A small meaningful API makes invalid states harder to create.",
    "syntax": "public void deposit(int amount) { /* validate, then update */ }",
    "breakdown": [
      [
        "public void deposit(int amount) { /* validate, then update */ }",
        "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals."
      ],
      [
        "private",
        "Restricts direct access to the declaring class (including its nested classes)."
      ],
      [
        "public",
        "Exposes an operation to callers."
      ]
    ],
    "example": "class Account {\nprivate int balance;\n    public void deposit(int amount) { if (amount <= 0 || amount > Integer.MAX_VALUE - balance) throw new IllegalArgumentException(\"Invalid deposit\"); balance += amount; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(10); a.deposit(5); System.out.println(a.getBalance());\n    }\n}\n",
    "output": "15",
    "lines": [
      [
        "class Account {",
        "Defines the class that owns its state."
      ],
      [
        "private int balance;",
        "Declares the private storage; callers cannot access it directly."
      ],
      [
        "public void deposit(int amount) { if (amount <= 0 || amount > Integer.MAX_VALUE - balance) throw new IllegalArgumentException(\"Invalid deposit\"); balance += amount; }",
        "Defines the public operation and its implementation."
      ],
      [
        "public int getBalance() { return balance; }",
        "Defines the public operation and its implementation."
      ],
      [
        "}",
        "Closes the block."
      ],
      [
        "public class Example {",
        "Declares the runnable class."
      ],
      [
        "public static void main(String[] args) {",
        "Entry point of the program."
      ],
      [
        "Account a = new Account(); a.deposit(10); a.deposit(5); System.out.println(a.getBalance());",
        "Creates or uses an object and prints the result."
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 30",
      "code": "class Account {\nprivate int balance;\n    public void deposit(int amount) { if (amount <= 0 || amount > Integer.MAX_VALUE - balance) throw new IllegalArgumentException(\"Invalid deposit\"); balance += amount; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(30); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "mistakes": [
      "Avoid a public setter when a domain operation is more appropriate."
    ],
    "guided": {
      "task": "Trace the basic example and predict its output.",
      "hints": [
        "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals.",
        "Follow each operation in main in order."
      ]
    },
    "independent": {
      "task": "Recreate the practical example from memory. Expected output: 30",
      "solution": "class Account {\nprivate int balance;\n    public void deposit(int amount) { if (amount <= 0 || amount > Integer.MAX_VALUE - balance) throw new IllegalArgumentException(\"Invalid deposit\"); balance += amount; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(30); System.out.println(a.getBalance());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which API better expresses a bank deposit?",
        "o": [
          "deposit(amount)",
          "A public balance field",
          "None of these"
        ],
        "a": 0,
        "why": "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "15"
        ],
        "a": 2,
        "why": "Trace the public operations in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "30",
          "No output"
        ],
        "a": 1,
        "why": "Follow the operations in order."
      }
    ],
    "drill": {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public void deposit(int amount) { /* validate, then update */ }"
    },
    "recap": [
      "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals.",
      "Avoid a public setter when a domain operation is more appropriate."
    ],
    "mastery": [
      "I can explain the access rules.",
      "I can trace the output.",
      "I can write and test the example."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[15] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Introduction to Encapsulation drill",
      "task": "Write an Account class demonstrating introduction to encapsulation. Expected output: 40",
      "hint": "Use private storage and a public operation.",
      "solution": "class Account {\nprivate int balance;\n    public void deposit(int n) { if (n > 0) balance += n; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.deposit(40); a.deposit(-5); System.out.println(a.getBalance());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Data Hiding drill",
      "task": "Write an Account class demonstrating data hiding. Expected output: 6",
      "hint": "Use private storage and a public operation.",
      "solution": "class Account {\nprivate int cents = 250;\n    public int wholeUnits() { return cents / 100; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.wholeUnits() * 3);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "private Fields drill",
      "task": "Write an Account class demonstrating private fields. Expected output: 10",
      "hint": "Use private storage and a public operation.",
      "solution": "class Account {\nprivate int balance = 7;\n    public int read() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.read() + 3);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Getter Methods drill",
      "task": "Write an Account class demonstrating getter methods. Expected output: 24",
      "hint": "Use private storage and a public operation.",
      "solution": "class Account {\nprivate int balance = 12;\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); System.out.println(a.getBalance() * 2);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Setter Methods drill",
      "task": "Write an Account class demonstrating setter methods. Expected output: 19",
      "hint": "Use private storage and a public operation.",
      "solution": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\n        Account a = new Account(); a.setBalance(19); System.out.println(a.getBalance());\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Student record",
      "task": "Create a Student with a private name and getter. Expected output: Ana",
      "hint": "Initialize the name in a constructor.",
      "solution": "class Student { private final String name; Student(String n){name=n;} public String getName(){return name;} }\npublic class Example { public static void main(String[] args){System.out.println(new Student(\"Ana\").getName());} }"
    },
    {
      "level": "Intermediate",
      "title": "Employee salary",
      "task": "Reject a negative salary before assignment. Expected output: 500",
      "hint": "Throw IllegalArgumentException.",
      "solution": "class Employee { private int salary; void setSalary(int n){if(n<0) throw new IllegalArgumentException(); salary=n;} int getSalary(){return salary;} }\npublic class Example { public static void main(String[] args){Employee e=new Employee(); e.setSalary(500); System.out.println(e.getSalary());} }"
    },
    {
      "level": "Intermediate",
      "title": "Private access error",
      "task": "Demonstrate an illegal direct read of a private field. Expected failure: private access",
      "hint": "The unrelated Example class cannot read balance.",
      "solution": "class Account {\nprivate int balance;\n}\npublic class Example {\n    public static void main(String[] args) {\nSystem.out.println(new Account().balance);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid deposit exception",
      "task": "Demonstrate an uncaught invalid input exception. Expected failure: IllegalArgumentException",
      "hint": "Throw before changing state.",
      "solution": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { if (balance < 0) throw new IllegalArgumentException(\"Negative\"); this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\nnew Account().setBalance(-1);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Fix shadowing",
      "task": "Write a setter that correctly updates the field. Expected output: 42",
      "hint": "Use this.balance.",
      "solution": "class Account {\nprivate int balance;\n    public void setBalance(int balance) { this.balance = balance; }\n    public int getBalance() { return balance; }\n}\npublic class Example {\n    public static void main(String[] args) {\nAccount a=new Account(); a.setBalance(42); System.out.println(a.getBalance());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Immutable student scores",
      "task": "Protect an array using defensive copies in constructor and getter. Expected output: 90",
      "hint": "Use clone twice.",
      "solution": "final class Student { private final int[] scores; Student(int[] s){scores=s.clone();} int[] getScores(){return scores.clone();} }\npublic class Example { public static void main(String[] args){int[] a={90}; Student s=new Student(a); a[0]=0; s.getScores()[0]=1; System.out.println(s.getScores()[0]);} }"
    },
    {
      "level": "Advanced",
      "title": "BankAccount withdrawal",
      "task": "Implement deposit and withdrawal with nonnegative balance and overflow protection. Expected output: 70",
      "hint": "Reject invalid amounts before mutation.",
      "solution": "class BankAccount { private int balance; void deposit(int n){if(n<=0 || n>Integer.MAX_VALUE-balance) throw new IllegalArgumentException(); balance+=n;} void withdraw(int n){if(n<=0 || n>balance) throw new IllegalArgumentException(); balance-=n;} int getBalance(){return balance;} }\npublic class Example { public static void main(String[] args){BankAccount a=new BankAccount(); a.deposit(100); a.withdraw(30); System.out.println(a.getBalance());} }"
    },
    {
      "level": "Advanced",
      "title": "Immutable final field error",
      "task": "Demonstrate that a final field cannot be reassigned. Expected failure: final variable",
      "hint": "Initialize it once.",
      "solution": "class Account {\nprivate final int balance=1;\nvoid change(){balance=2;}\n}\npublic class Example {\n    public static void main(String[] args) {\n\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "Which operation should change a balance?",
      "o": [
        "Any external assignment",
        "None of these",
        "A validated deposit method"
      ],
      "a": 2,
      "why": "Encapsulation bundles state and operations in a class and controls access through its API."
    },
    {
      "q": "Does private encrypt a field?",
      "o": [
        "None of these",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "Data hiding restricts direct access to implementation details."
    },
    {
      "q": "Can an unrelated class read a private field directly?",
      "o": [
        "No",
        "Yes",
        "None of these"
      ],
      "a": 0,
      "why": "A private field cannot be directly accessed by an unrelated class, even in the same source file."
    },
    {
      "q": "What does a getter normally do?",
      "o": [
        "Always change a field",
        "None of these",
        "Return information"
      ],
      "a": 2,
      "why": "A getter returns information about an object. It need not expose every field."
    },
    {
      "q": "What does this.balance refer to?",
      "o": [
        "None of these",
        "The object field",
        "The parameter"
      ],
      "a": 1,
      "why": "A setter is a method that updates a field, often using this to distinguish the field from a parameter."
    },
    {
      "q": "When should validation happen?",
      "o": [
        "Before assignment",
        "After storing invalid data",
        "None of these"
      ],
      "a": 0,
      "why": "Validate input before assigning it. Invalid values can be rejected with IllegalArgumentException."
    },
    {
      "q": "What can a stable API hide?",
      "o": [
        "All programming errors",
        "None of these",
        "Internal representation"
      ],
      "a": 2,
      "why": "A stable public API separates callers from internal representation."
    },
    {
      "q": "Does final on an array reference freeze its elements?",
      "o": [
        "None of these",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "An immutable object cannot change its observable state after construction. Use private final fields, no mutators, and defensive copies for mutable data."
    },
    {
      "q": "Which API better expresses a bank deposit?",
      "o": [
        "deposit(amount)",
        "A public balance field",
        "None of these"
      ],
      "a": 0,
      "why": "Expose only operations callers need, validate constructors and mutators, and avoid leaking mutable internals."
    },
    {
      "q": "How do you protect a mutable array in an immutable object?",
      "o": [
        "None of these",
        "Copy it on input and output",
        "Return the original array"
      ],
      "a": 1,
      "why": "Defensive copies prevent callers from mutating internal state."
    }
  ],
  "drills": [
    {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private int balance;"
    },
    {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public int getBalance() { return balance; }"
    },
    {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "public void setBalance(int balance) { this.balance = balance; }"
    },
    {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "if (balance < 0) throw new IllegalArgumentException(\"Negative\");"
    },
    {
      "prompt": "Recall the syntax shown in this lesson.",
      "answer": "private final int balance;"
    }
  ]
};
