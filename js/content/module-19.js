window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
  "m19-l1": {
    "objectives": [
      "Explain Introduction to Collection Framework",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Collections store groups of objects using reusable interfaces and implementations.",
    "why": "Grow a group without manually resizing an array.",
    "syntax": "List<String> names = new ArrayList<>();",
    "breakdown": [
      [
        "List<String> names = new ArrayList<>();",
        "Collections store groups of objects using reusable interfaces and implementations."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> names=new ArrayList<>(); names.add(\"Ana\"); System.out.println(names);\n    }\n}\n",
    "output": "[Ana]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> names=new ArrayList<>(); names.add(\"Ana\"); System.out.println(names);",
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
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> n=new ArrayList<>(); n.add(3); n.add(5); System.out.println(n.size());\n    }\n}\n"
    },
    "mistakes": [
      "Map belongs to the framework but does not extend Collection."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Collections store groups of objects using reusable interfaces and implementations.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 2",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> n=new ArrayList<>(); n.add(3); n.add(5); System.out.println(n.size());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which interface represents an ordered sequence?",
        "o": [
          "Map",
          "None of these",
          "List"
        ],
        "a": 2,
        "why": "Collections store groups of objects using reusable interfaces and implementations."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "[Ana]",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "2",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Introduction to Collection Framework from memory.",
      "answer": "List<String> names = new ArrayList<>();"
    },
    "recap": [
      "Collections store groups of objects using reusable interfaces and implementations.",
      "Map belongs to the framework but does not extend Collection."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l2": {
    "objectives": [
      "Explain Collection Hierarchy",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "List, Set and Queue extend Collection; Map is a separate interface.",
    "why": "Choose a contract before choosing an implementation.",
    "syntax": "Collection<String> c = new ArrayList<>();",
    "breakdown": [
      [
        "Collection<String> c = new ArrayList<>();",
        "List, Set and Queue extend Collection; Map is a separate interface."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Collection<String> c=new ArrayList<>(); c.add(\"A\"); System.out.println(c.size());\n    }\n}\n",
    "output": "1",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Collection<String> c=new ArrayList<>(); c.add(\"A\"); System.out.println(c.size());",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: true / false",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Collection.class.isAssignableFrom(Set.class)); System.out.println(Collection.class.isAssignableFrom(Map.class));\n    }\n}\n"
    },
    "mistakes": [
      "Do not assign a Map to a Collection reference."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "List, Set and Queue extend Collection; Map is a separate interface.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: true / false",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(Collection.class.isAssignableFrom(Set.class)); System.out.println(Collection.class.isAssignableFrom(Map.class));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Does Map extend Collection?",
        "o": [
          "None of these",
          "No",
          "Yes"
        ],
        "a": 1,
        "why": "List, Set and Queue extend Collection; Map is a separate interface."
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
          "true\nfalse"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Collection Hierarchy from memory.",
      "answer": "Collection<String> c = new ArrayList<>();"
    },
    "recap": [
      "List, Set and Queue extend Collection; Map is a separate interface.",
      "Do not assign a Map to a Collection reference."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l3": {
    "objectives": [
      "Explain List Interface",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "A List preserves positional order and permits duplicates.",
    "why": "Use indexes for student records.",
    "syntax": "List<String> a = new ArrayList<>();",
    "breakdown": [
      [
        "List<String> a = new ArrayList<>();",
        "A List preserves positional order and permits duplicates."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=Arrays.asList(\"A\",\"B\",\"A\"); System.out.println(a.get(2));\n    }\n}\n",
    "output": "A",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> a=Arrays.asList(\"A\",\"B\",\"A\"); System.out.println(a.get(2));",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [A, C]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=new ArrayList<>(Arrays.asList(\"A\",\"B\")); a.set(1,\"C\"); System.out.println(a);\n    }\n}\n"
    },
    "mistakes": [
      "Indexes start at zero."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "A List preserves positional order and permits duplicates.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [A, C]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=new ArrayList<>(Arrays.asList(\"A\",\"B\")); a.set(1,\"C\"); System.out.println(a);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Can a List contain duplicates?",
        "o": [
          "Yes",
          "No",
          "None of these"
        ],
        "a": 0,
        "why": "A List preserves positional order and permits duplicates."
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
          "[A, C]",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for List Interface from memory.",
      "answer": "List<String> a = new ArrayList<>();"
    },
    "recap": [
      "A List preserves positional order and permits duplicates.",
      "Indexes start at zero."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l4": {
    "objectives": [
      "Explain ArrayList",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "ArrayList is a resizable array implementation of List.",
    "why": "Access elements by index and append records.",
    "syntax": "ArrayList<String> a = new ArrayList<>();",
    "breakdown": [
      [
        "ArrayList<String> a = new ArrayList<>();",
        "ArrayList is a resizable array implementation of List."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        ArrayList<String> a=new ArrayList<>(); a.add(\"Ana\"); a.add(\"Ben\"); System.out.println(a);\n    }\n}\n",
    "output": "[Ana, Ben]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "ArrayList<String> a=new ArrayList<>(); a.add(\"Ana\"); a.add(\"Ben\"); System.out.println(a);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [10, 30]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        ArrayList<Integer> a=new ArrayList<>(Arrays.asList(10,20,30)); a.remove(Integer.valueOf(20)); System.out.println(a);\n    }\n}\n"
    },
    "mistakes": [
      "remove(int) removes by index, not value."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "ArrayList is a resizable array implementation of List.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [10, 30]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        ArrayList<Integer> a=new ArrayList<>(Arrays.asList(10,20,30)); a.remove(Integer.valueOf(20)); System.out.println(a);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method returns the element count?",
        "o": [
          "length()",
          "None of these",
          "size()"
        ],
        "a": 2,
        "why": "ArrayList is a resizable array implementation of List."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "[Ana, Ben]",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "[10, 30]",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for ArrayList from memory.",
      "answer": "ArrayList<String> a = new ArrayList<>();"
    },
    "recap": [
      "ArrayList is a resizable array implementation of List.",
      "remove(int) removes by index, not value."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l5": {
    "objectives": [
      "Explain LinkedList",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "LinkedList implements List and Deque using linked nodes.",
    "why": "Add or remove at either end.",
    "syntax": "LinkedList<String> a = new LinkedList<>();",
    "breakdown": [
      [
        "LinkedList<String> a = new LinkedList<>();",
        "LinkedList implements List and Deque using linked nodes."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        LinkedList<String> a=new LinkedList<>(); a.addFirst(\"B\"); a.addFirst(\"A\"); System.out.println(a);\n    }\n}\n",
    "output": "[A, B]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "LinkedList<String> a=new LinkedList<>(); a.addFirst(\"B\"); a.addFirst(\"A\"); System.out.println(a);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: B / [A]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        LinkedList<String> a=new LinkedList<>(Arrays.asList(\"A\",\"B\")); System.out.println(a.removeLast()); System.out.println(a);\n    }\n}\n"
    },
    "mistakes": [
      "Indexed access may require traversing nodes."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "LinkedList implements List and Deque using linked nodes.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: B / [A]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        LinkedList<String> a=new LinkedList<>(Arrays.asList(\"A\",\"B\")); System.out.println(a.removeLast()); System.out.println(a);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method removes the last element?",
        "o": [
          "None of these",
          "removeLast()",
          "removeFirst()"
        ],
        "a": 1,
        "why": "LinkedList implements List and Deque using linked nodes."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "[A, B]",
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
          "B\n[A]"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for LinkedList from memory.",
      "answer": "LinkedList<String> a = new LinkedList<>();"
    },
    "recap": [
      "LinkedList implements List and Deque using linked nodes.",
      "Indexed access may require traversing nodes."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l6": {
    "objectives": [
      "Explain Set Interface",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "A Set contains no duplicate elements according to its equality rules.",
    "why": "Track unique IDs.",
    "syntax": "Set<String> s = new HashSet<>();",
    "breakdown": [
      [
        "Set<String> s = new HashSet<>();",
        "A Set contains no duplicate elements according to its equality rules."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<String> s=new HashSet<>(); s.add(\"A\"); System.out.println(s.add(\"A\"));\n    }\n}\n",
    "output": "false",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Set<String> s=new HashSet<>(); s.add(\"A\"); System.out.println(s.add(\"A\"));",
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
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new HashSet<>(Arrays.asList(1,2,2)); System.out.println(s.size());\n    }\n}\n"
    },
    "mistakes": [
      "Set has no positional get method."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "A Set contains no duplicate elements according to its equality rules.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 2",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new HashSet<>(Arrays.asList(1,2,2)); System.out.println(s.size());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What does adding an existing element return?",
        "o": [
          "false",
          "true",
          "None of these"
        ],
        "a": 0,
        "why": "A Set contains no duplicate elements according to its equality rules."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "false"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "2",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Set Interface from memory.",
      "answer": "Set<String> s = new HashSet<>();"
    },
    "recap": [
      "A Set contains no duplicate elements according to its equality rules.",
      "Set has no positional get method."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l7": {
    "objectives": [
      "Explain HashSet",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "HashSet uses hashing and has no guaranteed iteration order.",
    "why": "Check membership efficiently.",
    "syntax": "Set<Integer> s = new HashSet<>();",
    "breakdown": [
      [
        "Set<Integer> s = new HashSet<>();",
        "HashSet uses hashing and has no guaranteed iteration order."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new HashSet<>(Arrays.asList(3,1,2)); System.out.println(s.contains(2));\n    }\n}\n",
    "output": "true",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Set<Integer> s=new HashSet<>(Arrays.asList(3,1,2)); System.out.println(s.contains(2));",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [1, 3]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new HashSet<>(Arrays.asList(3,1,3)); System.out.println(new TreeSet<>(s));\n    }\n}\n"
    },
    "mistakes": [
      "Never assume HashSet iteration order."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "HashSet uses hashing and has no guaranteed iteration order.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [1, 3]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new HashSet<>(Arrays.asList(3,1,3)); System.out.println(new TreeSet<>(s));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Is HashSet iteration order guaranteed?",
        "o": [
          "Yes",
          "None of these",
          "No"
        ],
        "a": 2,
        "why": "HashSet uses hashing and has no guaranteed iteration order."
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
          "[1, 3]",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for HashSet from memory.",
      "answer": "Set<Integer> s = new HashSet<>();"
    },
    "recap": [
      "HashSet uses hashing and has no guaranteed iteration order.",
      "Never assume HashSet iteration order."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l8": {
    "objectives": [
      "Explain LinkedHashSet",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "LinkedHashSet maintains insertion order while removing duplicates.",
    "why": "Keep unique entries in arrival order.",
    "syntax": "Set<String> s = new LinkedHashSet<>();",
    "breakdown": [
      [
        "Set<String> s = new LinkedHashSet<>();",
        "LinkedHashSet maintains insertion order while removing duplicates."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<String> s=new LinkedHashSet<>(Arrays.asList(\"B\",\"A\",\"B\")); System.out.println(s);\n    }\n}\n",
    "output": "[B, A]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Set<String> s=new LinkedHashSet<>(Arrays.asList(\"B\",\"A\",\"B\")); System.out.println(s);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [3, 2, 1]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new LinkedHashSet<>(Arrays.asList(3,1,2)); s.remove(1); s.add(1); System.out.println(s);\n    }\n}\n"
    },
    "mistakes": [
      "Readding an existing element does not move it."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "LinkedHashSet maintains insertion order while removing duplicates.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [3, 2, 1]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new LinkedHashSet<>(Arrays.asList(3,1,2)); s.remove(1); s.add(1); System.out.println(s);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which order is maintained?",
        "o": [
          "None of these",
          "Insertion order",
          "Sorted order"
        ],
        "a": 1,
        "why": "LinkedHashSet maintains insertion order while removing duplicates."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "[B, A]",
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
          "[3, 2, 1]"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for LinkedHashSet from memory.",
      "answer": "Set<String> s = new LinkedHashSet<>();"
    },
    "recap": [
      "LinkedHashSet maintains insertion order while removing duplicates.",
      "Readding an existing element does not move it."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l9": {
    "objectives": [
      "Explain TreeSet",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "TreeSet orders unique elements by natural ordering or a comparator.",
    "why": "Keep sorted unique scores.",
    "syntax": "Set<Integer> s = new TreeSet<>();",
    "breakdown": [
      [
        "Set<Integer> s = new TreeSet<>();",
        "TreeSet orders unique elements by natural ordering or a comparator."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Set<Integer> s=new TreeSet<>(Arrays.asList(3,1,2,1)); System.out.println(s);\n    }\n}\n",
    "output": "[1, 2, 3]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Set<Integer> s=new TreeSet<>(Arrays.asList(3,1,2,1)); System.out.println(s);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 30",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        TreeSet<Integer> s=new TreeSet<>(Arrays.asList(10,20,30)); System.out.println(s.higher(20));\n    }\n}\n"
    },
    "mistakes": [
      "Elements must be mutually comparable under the chosen ordering."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "TreeSet orders unique elements by natural ordering or a comparator.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 30",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        TreeSet<Integer> s=new TreeSet<>(Arrays.asList(10,20,30)); System.out.println(s.higher(20));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method finds a strictly greater element?",
        "o": [
          "higher()",
          "first()",
          "None of these"
        ],
        "a": 0,
        "why": "TreeSet orders unique elements by natural ordering or a comparator."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "[1, 2, 3]"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "30",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for TreeSet from memory.",
      "answer": "Set<Integer> s = new TreeSet<>();"
    },
    "recap": [
      "TreeSet orders unique elements by natural ordering or a comparator.",
      "Elements must be mutually comparable under the chosen ordering."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l10": {
    "objectives": [
      "Explain Queue Interface",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Queue represents elements awaiting processing; ordering depends on implementation.",
    "why": "Process tasks in arrival order with a LinkedList queue.",
    "syntax": "Queue<String> q = new LinkedList<>();",
    "breakdown": [
      [
        "Queue<String> q = new LinkedList<>();",
        "Queue represents elements awaiting processing; ordering depends on implementation."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<String> q=new LinkedList<>(); q.offer(\"A\"); q.offer(\"B\"); System.out.println(q.poll());\n    }\n}\n",
    "output": "A",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Queue<String> q=new LinkedList<>(); q.offer(\"A\"); q.offer(\"B\"); System.out.println(q.poll());",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: null",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<String> q=new LinkedList<>(); System.out.println(q.poll());\n    }\n}\n"
    },
    "mistakes": [
      "poll returns null when empty; remove throws."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Queue represents elements awaiting processing; ordering depends on implementation.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: null",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<String> q=new LinkedList<>(); System.out.println(q.poll());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method retrieves and removes the head safely when empty?",
        "o": [
          "element()",
          "None of these",
          "poll()"
        ],
        "a": 2,
        "why": "Queue represents elements awaiting processing; ordering depends on implementation."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "A",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "null",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Queue Interface from memory.",
      "answer": "Queue<String> q = new LinkedList<>();"
    },
    "recap": [
      "Queue represents elements awaiting processing; ordering depends on implementation.",
      "poll returns null when empty; remove throws."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l11": {
    "objectives": [
      "Explain PriorityQueue",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "PriorityQueue exposes the least element under its ordering at the head.",
    "why": "Process tasks by priority.",
    "syntax": "Queue<Integer> q = new PriorityQueue<>();",
    "breakdown": [
      [
        "Queue<Integer> q = new PriorityQueue<>();",
        "PriorityQueue exposes the least element under its ordering at the head."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<Integer> q=new PriorityQueue<>(Arrays.asList(3,1,2)); while(!q.isEmpty()) System.out.println(q.poll());\n    }\n}\n",
    "output": "1\n2\n3",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Queue<Integer> q=new PriorityQueue<>(Arrays.asList(3,1,2)); while(!q.isEmpty()) System.out.println(q.poll());",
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
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<Integer> q=new PriorityQueue<>(Collections.reverseOrder()); q.addAll(Arrays.asList(1,3,2)); System.out.println(q.peek());\n    }\n}\n"
    },
    "mistakes": [
      "Iteration is not guaranteed to be sorted; poll repeatedly."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "PriorityQueue exposes the least element under its ordering at the head.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 3",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<Integer> q=new PriorityQueue<>(Collections.reverseOrder()); q.addAll(Arrays.asList(1,3,2)); System.out.println(q.peek());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which operation removes the head?",
        "o": [
          "None of these",
          "poll()",
          "peek()"
        ],
        "a": 1,
        "why": "PriorityQueue exposes the least element under its ordering at the head."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "1\n2\n3",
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
      "prompt": "Write the syntax for PriorityQueue from memory.",
      "answer": "Queue<Integer> q = new PriorityQueue<>();"
    },
    "recap": [
      "PriorityQueue exposes the least element under its ordering at the head.",
      "Iteration is not guaranteed to be sorted; poll repeatedly."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l12": {
    "objectives": [
      "Explain Map Interface",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Map associates unique keys with values.",
    "why": "Find a record by ID.",
    "syntax": "Map<Integer,String> m = new HashMap<>();",
    "breakdown": [
      [
        "Map<Integer,String> m = new HashMap<>();",
        "Map associates unique keys with values."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<Integer,String> m=new HashMap<>(); m.put(1,\"Ana\"); System.out.println(m.get(1));\n    }\n}\n",
    "output": "Ana",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Map<Integer,String> m=new HashMap<>(); m.put(1,\"Ana\"); System.out.println(m.get(1));",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 1 / B",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<Integer,String> m=new HashMap<>(); m.put(1,\"A\"); m.put(1,\"B\"); System.out.println(m.size()); System.out.println(m.get(1));\n    }\n}\n"
    },
    "mistakes": [
      "Putting an existing key replaces its value."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Map associates unique keys with values.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 1 / B",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<Integer,String> m=new HashMap<>(); m.put(1,\"A\"); m.put(1,\"B\"); System.out.println(m.size()); System.out.println(m.get(1));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Are duplicate keys allowed as separate entries?",
        "o": [
          "No",
          "Yes",
          "None of these"
        ],
        "a": 0,
        "why": "Map associates unique keys with values."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "Ana"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "1\nB",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Map Interface from memory.",
      "answer": "Map<Integer,String> m = new HashMap<>();"
    },
    "recap": [
      "Map associates unique keys with values.",
      "Putting an existing key replaces its value."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l13": {
    "objectives": [
      "Explain HashMap",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "HashMap uses hashing for key lookup and has no guaranteed iteration order.",
    "why": "Build a contact book.",
    "syntax": "Map<String,String> m = new HashMap<>();",
    "breakdown": [
      [
        "Map<String,String> m = new HashMap<>();",
        "HashMap uses hashing for key lookup and has no guaranteed iteration order."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,String> m=new HashMap<>(); m.put(\"Ana\",\"123\"); System.out.println(m.get(\"Ana\"));\n    }\n}\n",
    "output": "123",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Map<String,String> m=new HashMap<>(); m.put(\"Ana\",\"123\"); System.out.println(m.get(\"Ana\"));",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: {A=1, B=2}",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new HashMap<>(); m.put(\"B\",2); m.put(\"A\",1); System.out.println(new TreeMap<>(m));\n    }\n}\n"
    },
    "mistakes": [
      "Do not assume key iteration order."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "HashMap uses hashing for key lookup and has no guaranteed iteration order.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: {A=1, B=2}",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new HashMap<>(); m.put(\"B\",2); m.put(\"A\",1); System.out.println(new TreeMap<>(m));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which checks whether a key exists?",
        "o": [
          "contains()",
          "None of these",
          "containsKey()"
        ],
        "a": 2,
        "why": "HashMap uses hashing for key lookup and has no guaranteed iteration order."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "123",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "{A=1, B=2}",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for HashMap from memory.",
      "answer": "Map<String,String> m = new HashMap<>();"
    },
    "recap": [
      "HashMap uses hashing for key lookup and has no guaranteed iteration order.",
      "Do not assume key iteration order."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l14": {
    "objectives": [
      "Explain LinkedHashMap",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "LinkedHashMap normally maintains insertion order of keys.",
    "why": "Display records in entry order.",
    "syntax": "Map<String,Integer> m = new LinkedHashMap<>();",
    "breakdown": [
      [
        "Map<String,Integer> m = new LinkedHashMap<>();",
        "LinkedHashMap normally maintains insertion order of keys."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new LinkedHashMap<>(); m.put(\"B\",2); m.put(\"A\",1); System.out.println(m);\n    }\n}\n",
    "output": "{B=2, A=1}",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Map<String,Integer> m=new LinkedHashMap<>(); m.put(\"B\",2); m.put(\"A\",1); System.out.println(m);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: {B=3, A=1}",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new LinkedHashMap<>(); m.put(\"B\",2); m.put(\"A\",1); m.put(\"B\",3); System.out.println(m);\n    }\n}\n"
    },
    "mistakes": [
      "Default insertion order differs from optional access order."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "LinkedHashMap normally maintains insertion order of keys.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: {B=3, A=1}",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new LinkedHashMap<>(); m.put(\"B\",2); m.put(\"A\",1); m.put(\"B\",3); System.out.println(m);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "What is the default order?",
        "o": [
          "None of these",
          "Insertion order",
          "Key sorting"
        ],
        "a": 1,
        "why": "LinkedHashMap normally maintains insertion order of keys."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "{B=2, A=1}",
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
          "{B=3, A=1}"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for LinkedHashMap from memory.",
      "answer": "Map<String,Integer> m = new LinkedHashMap<>();"
    },
    "recap": [
      "LinkedHashMap normally maintains insertion order of keys.",
      "Default insertion order differs from optional access order."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l15": {
    "objectives": [
      "Explain TreeMap",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "TreeMap sorts keys by natural ordering or comparator.",
    "why": "Display records by sorted ID.",
    "syntax": "Map<Integer,String> m = new TreeMap<>();",
    "breakdown": [
      [
        "Map<Integer,String> m = new TreeMap<>();",
        "TreeMap sorts keys by natural ordering or comparator."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<Integer,String> m=new TreeMap<>(); m.put(2,\"B\"); m.put(1,\"A\"); System.out.println(m);\n    }\n}\n",
    "output": "{1=A, 2=B}",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "Map<Integer,String> m=new TreeMap<>(); m.put(2,\"B\"); m.put(1,\"A\"); System.out.println(m);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 1",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        TreeMap<Integer,String> m=new TreeMap<>(); m.put(3,\"C\"); m.put(1,\"A\"); System.out.println(m.firstKey());\n    }\n}\n"
    },
    "mistakes": [
      "Sorting is by key, not value."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "TreeMap sorts keys by natural ordering or comparator.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 1",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        TreeMap<Integer,String> m=new TreeMap<>(); m.put(3,\"C\"); m.put(1,\"A\"); System.out.println(m.firstKey());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is sorted by key?",
        "o": [
          "TreeMap",
          "HashMap",
          "None of these"
        ],
        "a": 0,
        "why": "TreeMap sorts keys by natural ordering or comparator."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "{1=A, 2=B}"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "1",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for TreeMap from memory.",
      "answer": "Map<Integer,String> m = new TreeMap<>();"
    },
    "recap": [
      "TreeMap sorts keys by natural ordering or comparator.",
      "Sorting is by key, not value."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l16": {
    "objectives": [
      "Explain Iterators",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element.",
    "why": "Remove matching records safely while traversing.",
    "syntax": "Iterator<String> it = list.iterator();",
    "breakdown": [
      [
        "Iterator<String> it = list.iterator();",
        "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"A\",\"B\")); Iterator<String> it=list.iterator(); while(it.hasNext()) System.out.println(it.next());\n    }\n}\n",
    "output": "A\nB",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> list=new ArrayList<>(Arrays.asList(\"A\",\"B\")); Iterator<String> it=list.iterator(); while(it.hasNext()) System.out.println(it.next());",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [1, 3]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=new ArrayList<>(Arrays.asList(1,2,3)); Iterator<Integer> it=list.iterator(); while(it.hasNext()) if(it.next()==2) it.remove(); System.out.println(list);\n    }\n}\n"
    },
    "mistakes": [
      "Do not call remove before next."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [1, 3]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=new ArrayList<>(Arrays.asList(1,2,3)); Iterator<Integer> it=list.iterator(); while(it.hasNext()) if(it.next()==2) it.remove(); System.out.println(list);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which checks for another element?",
        "o": [
          "next()",
          "None of these",
          "hasNext()"
        ],
        "a": 2,
        "why": "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "A\nB",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "[1, 3]",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Iterators from memory.",
      "answer": "Iterator<String> it = list.iterator();"
    },
    "recap": [
      "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element.",
      "Do not call remove before next."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l17": {
    "objectives": [
      "Explain Enhanced for Loop with Collections",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Enhanced for visits each element of an Iterable.",
    "why": "Read all student names simply.",
    "syntax": "for (String n : list) { System.out.println(n); }",
    "breakdown": [
      [
        "for (String n : list) { System.out.println(n); }",
        "Enhanced for visits each element of an Iterable."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=Arrays.asList(\"A\",\"B\"); for(String n:list) System.out.println(n);\n    }\n}\n",
    "output": "A\nB",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> list=Arrays.asList(\"A\",\"B\"); for(String n:list) System.out.println(n);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: A:1",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new TreeMap<>(); m.put(\"A\",1); for(Map.Entry<String,Integer> e:m.entrySet()) System.out.println(e.getKey()+\":\"+e.getValue());\n    }\n}\n"
    },
    "mistakes": [
      "Do not structurally modify a list during enhanced for traversal."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Enhanced for visits each element of an Iterable.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: A:1",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new TreeMap<>(); m.put(\"A\",1); for(Map.Entry<String,Integer> e:m.entrySet()) System.out.println(e.getKey()+\":\"+e.getValue());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "How do you traverse map entries?",
        "o": [
          "None of these",
          "entrySet()",
          "Map directly"
        ],
        "a": 1,
        "why": "Enhanced for visits each element of an Iterable."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "A\nB",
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
          "A:1"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Enhanced for Loop with Collections from memory.",
      "answer": "for (String n : list) { System.out.println(n); }"
    },
    "recap": [
      "Enhanced for visits each element of an Iterable.",
      "Do not structurally modify a list during enhanced for traversal."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l18": {
    "objectives": [
      "Explain Collections Utility Class",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Collections provides static algorithms for collections, including sort, reverse and frequency.",
    "why": "Reuse tested algorithms.",
    "syntax": "Collections.sort(list);",
    "breakdown": [
      [
        "Collections.sort(list);",
        "Collections provides static algorithms for collections, including sort, reverse and frequency."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=new ArrayList<>(Arrays.asList(3,1,2)); Collections.sort(list); System.out.println(list);\n    }\n}\n",
    "output": "[1, 2, 3]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<Integer> list=new ArrayList<>(Arrays.asList(3,1,2)); Collections.sort(list); System.out.println(list);",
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
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=Arrays.asList(1,2,1); System.out.println(Collections.frequency(list,1));\n    }\n}\n"
    },
    "mistakes": [
      "Collection is an interface; Collections is a utility class."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Collections provides static algorithms for collections, including sort, reverse and frequency.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 2",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=Arrays.asList(1,2,1); System.out.println(Collections.frequency(list,1));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which counts occurrences?",
        "o": [
          "Collections.frequency()",
          "Collection.frequency()",
          "None of these"
        ],
        "a": 0,
        "why": "Collections provides static algorithms for collections, including sort, reverse and frequency."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "[1, 2, 3]"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "2",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Collections Utility Class from memory.",
      "answer": "Collections.sort(list);"
    },
    "recap": [
      "Collections provides static algorithms for collections, including sort, reverse and frequency.",
      "Collection is an interface; Collections is a utility class."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l19": {
    "objectives": [
      "Explain Sorting Collections",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Sort a mutable list using natural order or a comparator.",
    "why": "Rank scores or alphabetize names.",
    "syntax": "Collections.sort(list, Collections.reverseOrder());",
    "breakdown": [
      [
        "Collections.sort(list, Collections.reverseOrder());",
        "Sort a mutable list using natural order or a comparator."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> list=new ArrayList<>(Arrays.asList(2,3,1)); Collections.sort(list,Collections.reverseOrder()); System.out.println(list);\n    }\n}\n",
    "output": "[3, 2, 1]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<Integer> list=new ArrayList<>(Arrays.asList(2,3,1)); Collections.sort(list,Collections.reverseOrder()); System.out.println(list);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [Ana, Ben]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"Ben\",\"Ana\")); list.sort(Comparator.naturalOrder()); System.out.println(list);\n    }\n}\n"
    },
    "mistakes": [
      "Sorting requires a list that supports element replacement."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Sort a mutable list using natural order or a comparator.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [Ana, Ben]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"Ben\",\"Ana\")); list.sort(Comparator.naturalOrder()); System.out.println(list);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which comparator reverses natural order?",
        "o": [
          "Collections.frequency()",
          "None of these",
          "Collections.reverseOrder()"
        ],
        "a": 2,
        "why": "Sort a mutable list using natural order or a comparator."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "[3, 2, 1]",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "[Ana, Ben]",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Sorting Collections from memory.",
      "answer": "Collections.sort(list, Collections.reverseOrder());"
    },
    "recap": [
      "Sort a mutable list using natural order or a comparator.",
      "Sorting requires a list that supports element replacement."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l20": {
    "objectives": [
      "Explain Comparable",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Comparable defines a class natural ordering with compareTo.",
    "why": "Sort student objects by ID.",
    "syntax": "class Student implements Comparable<Student> { ... }",
    "breakdown": [
      [
        "class Student implements Comparable<Student> { ... }",
        "Comparable defines a class natural ordering with compareTo."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\nclass Student implements Comparable<Student> { int id; Student(int id){this.id=id;} public int compareTo(Student other){return Integer.compare(id,other.id);} public String toString(){return String.valueOf(id);} }\npublic class Example {\n    public static void main(String[] args) {\n        List<Student> list=new ArrayList<>(Arrays.asList(new Student(2),new Student(1))); Collections.sort(list); System.out.println(list);\n    }\n}\n",
    "output": "[1, 2]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
      [
        "class Student implements Comparable<Student> { int id; Student(int id){this.id=id;} public int compareTo(Student other){return Integer.compare(id,other.id);} public String toString(){return String.valueOf(id);} }",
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
        "List<Student> list=new ArrayList<>(Arrays.asList(new Student(2),new Student(1))); Collections.sort(list); System.out.println(list);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: -1",
      "code": "import java.util.*;\nclass Student implements Comparable<Student> { int id; Student(int id){this.id=id;} public int compareTo(Student other){return Integer.compare(id,other.id);} public String toString(){return String.valueOf(id);} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(1).compareTo(new Student(2)));\n    }\n}\n"
    },
    "mistakes": [
      "Use Integer.compare instead of subtraction to avoid overflow."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Comparable defines a class natural ordering with compareTo.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: -1",
      "solution": "import java.util.*;\nclass Student implements Comparable<Student> { int id; Student(int id){this.id=id;} public int compareTo(Student other){return Integer.compare(id,other.id);} public String toString(){return String.valueOf(id);} }\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new Student(1).compareTo(new Student(2)));\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which method defines natural ordering?",
        "o": [
          "None of these",
          "compareTo()",
          "compare()"
        ],
        "a": 1,
        "why": "Comparable defines a class natural ordering with compareTo."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "[1, 2]",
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
          "-1"
        ],
        "a": 2,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Comparable from memory.",
      "answer": "class Student implements Comparable<Student> { ... }"
    },
    "recap": [
      "Comparable defines a class natural ordering with compareTo.",
      "Use Integer.compare instead of subtraction to avoid overflow."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l21": {
    "objectives": [
      "Explain Comparator",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Comparator defines an external ordering using compare.",
    "why": "Sort the same objects by different criteria.",
    "syntax": "Comparator<String> c = Comparator.comparingInt(String::length);",
    "breakdown": [
      [
        "Comparator<String> c = Comparator.comparingInt(String::length);",
        "Comparator defines an external ordering using compare."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"Ben\",\"Al\")); list.sort(Comparator.comparingInt(String::length)); System.out.println(list);\n    }\n}\n",
    "output": "[Al, Ben]",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> list=new ArrayList<>(Arrays.asList(\"Ben\",\"Al\")); list.sort(Comparator.comparingInt(String::length)); System.out.println(list);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: [C, Al, Bo]",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"Bo\",\"Al\",\"C\")); list.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())); System.out.println(list);\n    }\n}\n"
    },
    "mistakes": [
      "Provide a consistent comparison and tie breaker when needed."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Comparator defines an external ordering using compare.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: [C, Al, Bo]",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(Arrays.asList(\"Bo\",\"Al\",\"C\")); list.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())); System.out.println(list);\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which interface defines external ordering?",
        "o": [
          "Comparator",
          "Comparable",
          "None of these"
        ],
        "a": 0,
        "why": "Comparator defines an external ordering using compare."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "Compilation error",
          "None of these",
          "[Al, Ben]"
        ],
        "a": 2,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "None of these",
          "[C, Al, Bo]",
          "No output"
        ],
        "a": 1,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Comparator from memory.",
      "answer": "Comparator<String> c = Comparator.comparingInt(String::length);"
    },
    "recap": [
      "Comparator defines an external ordering using compare.",
      "Provide a consistent comparison and tie breaker when needed."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  },
  "m19-l22": {
    "objectives": [
      "Explain Generics Introduction",
      "Choose the appropriate collection contract",
      "Trace and write a Java 8 example"
    ],
    "intro": "Generics parameterize types and enforce type safety at compile time.",
    "why": "Avoid unsafe casts when retrieving values.",
    "syntax": "List<String> list = new ArrayList<>();",
    "breakdown": [
      [
        "List<String> list = new ArrayList<>();",
        "Generics parameterize types and enforce type safety at compile time."
      ],
      [
        "Collection type",
        "An interface or implementation for storing elements or mappings."
      ],
      [
        "Operation",
        "Trace the collection state before and after each operation."
      ]
    ],
    "example": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> list=new ArrayList<>(); list.add(\"Ana\"); String n=list.get(0); System.out.println(n);\n    }\n}\n",
    "output": "Ana",
    "lines": [
      [
        "import java.util.*;",
        "Closes the block."
      ],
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
        "List<String> list=new ArrayList<>(); list.add(\"Ana\"); String n=list.get(0); System.out.println(n);",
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
      "text": "Save as Example.java. Compile with javac Example.java and run java Example. Expected output: 1",
      "code": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<? extends Number> list=Arrays.asList(1,2); System.out.println(list.get(0).intValue());\n    }\n}\n"
    },
    "mistakes": [
      "Generic arguments must be reference types, not primitives."
    ],
    "guided": {
      "task": "Predict the output, then identify the collection state.",
      "hints": [
        "Generics parameterize types and enforce type safety at compile time.",
        "Trace each call in main."
      ]
    },
    "independent": {
      "task": "Recreate the practical example without looking. Expected output: 1",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<? extends Number> list=Arrays.asList(1,2); System.out.println(list.get(0).intValue());\n    }\n}\n"
    },
    "quiz": [
      {
        "q": "Which is valid?",
        "o": [
          "List<int>",
          "None of these",
          "List<Integer>"
        ],
        "a": 2,
        "why": "Generics parameterize types and enforce type safety at compile time."
      },
      {
        "q": "What is the basic example output?",
        "o": [
          "None of these",
          "Ana",
          "Compilation error"
        ],
        "a": 1,
        "why": "Trace the calls in main."
      },
      {
        "q": "What is the practical example output?",
        "o": [
          "1",
          "No output",
          "None of these"
        ],
        "a": 0,
        "why": "Follow the calls in order."
      }
    ],
    "drill": {
      "prompt": "Write the syntax for Generics Introduction from memory.",
      "answer": "List<String> list = new ArrayList<>();"
    },
    "recap": [
      "Generics parameterize types and enforce type safety at compile time.",
      "Generic arguments must be reference types, not primitives."
    ],
    "mastery": [
      "I can explain the collection contract.",
      "I can predict the output.",
      "I can implement the example independently."
    ]
  }
});
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[19] = {
  "exercises": [
    {
      "level": "Beginner",
      "title": "Student list",
      "task": "Add two students and read the first. Expected ok: Ana",
      "hint": "Use List.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=new ArrayList<>(); a.add(\"Ana\"); a.add(\"Ben\"); System.out.println(a.get(0));\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Unique IDs",
      "task": "Count distinct IDs. Expected ok: 2",
      "hint": "Use HashSet.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        System.out.println(new HashSet<>(Arrays.asList(1,1,2)).size());\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Contact book",
      "task": "Create and read a contact. Expected ok: 123",
      "hint": "Use put and get.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,String> m=new HashMap<>(); m.put(\"Ana\",\"123\"); System.out.println(m.get(\"Ana\"));\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Sort scores",
      "task": "Sort three scores. Expected ok: [1, 2, 3]",
      "hint": "Use Collections.sort.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> a=new ArrayList<>(Arrays.asList(3,1,2)); Collections.sort(a); System.out.println(a);\n    }\n}\n"
    },
    {
      "level": "Beginner",
      "title": "Traverse names",
      "task": "Print names in insertion order. Expected ok: Ana / Ben",
      "hint": "Use enhanced for.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        for(String n:Arrays.asList(\"Ana\",\"Ben\")) System.out.println(n);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Generic type error",
      "task": "Observe rejection of a wrong element type. Expected compile: incompatible types",
      "hint": "Use String elements.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=new ArrayList<>(); a.add(1);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Primitive generic error",
      "task": "Observe rejection of primitive type argument. Expected compile: unexpected type",
      "hint": "Use Integer.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<int> a;\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Invalid index",
      "task": "Observe invalid list access. Expected runtime: IndexOutOfBoundsException",
      "hint": "Check size first.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<String> a=new ArrayList<>(); a.get(0);\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Iterator misuse",
      "task": "Observe remove before next. Expected runtime: IllegalStateException",
      "hint": "Call next first.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Iterator<String> it=new ArrayList<String>().iterator(); it.remove();\n    }\n}\n"
    },
    {
      "level": "Intermediate",
      "title": "Priority processing",
      "task": "Drain tasks in priority order. Expected ok: 2 / 3 / 4",
      "hint": "Poll repeatedly.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Queue<Integer> q=new PriorityQueue<>(Arrays.asList(4,2,3)); while(!q.isEmpty()) System.out.println(q.poll());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Student CRUD",
      "task": "Create, read, update and delete a student record. Expected ok: Ana / Ann / 0",
      "hint": "Use map operations.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<Integer,String> m=new TreeMap<>(); m.put(1,\"Ana\"); System.out.println(m.get(1)); m.put(1,\"Ann\"); System.out.println(m.get(1)); m.remove(1); System.out.println(m.size());\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Safe removal",
      "task": "Remove all even scores during traversal. Expected ok: [1, 3]",
      "hint": "Use iterator.remove.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        List<Integer> a=new ArrayList<>(Arrays.asList(1,2,3,4)); Iterator<Integer> it=a.iterator(); while(it.hasNext()) if(it.next()%2==0) it.remove(); System.out.println(a);\n    }\n}\n"
    },
    {
      "level": "Advanced",
      "title": "Frequency report",
      "task": "Count names and print sorted keys. Expected ok: {Ana=1, Ben=2}",
      "hint": "Use getOrDefault and TreeMap.",
      "solution": "import java.util.*;\n\npublic class Example {\n    public static void main(String[] args) {\n        Map<String,Integer> m=new TreeMap<>(); for(String n:Arrays.asList(\"Ben\",\"Ana\",\"Ben\")) m.put(n,m.getOrDefault(n,0)+1); System.out.println(m);\n    }\n}\n"
    }
  ],
  "quiz": [
    {
      "q": "Which interface represents an ordered sequence?",
      "o": [
        "Map",
        "None of these",
        "List"
      ],
      "a": 2,
      "why": "Collections store groups of objects using reusable interfaces and implementations."
    },
    {
      "q": "Does Map extend Collection?",
      "o": [
        "None of these",
        "No",
        "Yes"
      ],
      "a": 1,
      "why": "List, Set and Queue extend Collection; Map is a separate interface."
    },
    {
      "q": "Can a List contain duplicates?",
      "o": [
        "Yes",
        "No",
        "None of these"
      ],
      "a": 0,
      "why": "A List preserves positional order and permits duplicates."
    },
    {
      "q": "Which method returns the element count?",
      "o": [
        "length()",
        "None of these",
        "size()"
      ],
      "a": 2,
      "why": "ArrayList is a resizable array implementation of List."
    },
    {
      "q": "Which method removes the last element?",
      "o": [
        "None of these",
        "removeLast()",
        "removeFirst()"
      ],
      "a": 1,
      "why": "LinkedList implements List and Deque using linked nodes."
    },
    {
      "q": "What does adding an existing element return?",
      "o": [
        "false",
        "true",
        "None of these"
      ],
      "a": 0,
      "why": "A Set contains no duplicate elements according to its equality rules."
    },
    {
      "q": "Is HashSet iteration order guaranteed?",
      "o": [
        "Yes",
        "None of these",
        "No"
      ],
      "a": 2,
      "why": "HashSet uses hashing and has no guaranteed iteration order."
    },
    {
      "q": "Which order is maintained?",
      "o": [
        "None of these",
        "Insertion order",
        "Sorted order"
      ],
      "a": 1,
      "why": "LinkedHashSet maintains insertion order while removing duplicates."
    },
    {
      "q": "Which method finds a strictly greater element?",
      "o": [
        "higher()",
        "first()",
        "None of these"
      ],
      "a": 0,
      "why": "TreeSet orders unique elements by natural ordering or a comparator."
    },
    {
      "q": "Which method retrieves and removes the head safely when empty?",
      "o": [
        "element()",
        "None of these",
        "poll()"
      ],
      "a": 2,
      "why": "Queue represents elements awaiting processing; ordering depends on implementation."
    },
    {
      "q": "Which operation removes the head?",
      "o": [
        "None of these",
        "poll()",
        "peek()"
      ],
      "a": 1,
      "why": "PriorityQueue exposes the least element under its ordering at the head."
    },
    {
      "q": "Are duplicate keys allowed as separate entries?",
      "o": [
        "No",
        "Yes",
        "None of these"
      ],
      "a": 0,
      "why": "Map associates unique keys with values."
    },
    {
      "q": "Which checks whether a key exists?",
      "o": [
        "contains()",
        "None of these",
        "containsKey()"
      ],
      "a": 2,
      "why": "HashMap uses hashing for key lookup and has no guaranteed iteration order."
    },
    {
      "q": "What is the default order?",
      "o": [
        "None of these",
        "Insertion order",
        "Key sorting"
      ],
      "a": 1,
      "why": "LinkedHashMap normally maintains insertion order of keys."
    },
    {
      "q": "Which is sorted by key?",
      "o": [
        "TreeMap",
        "HashMap",
        "None of these"
      ],
      "a": 0,
      "why": "TreeMap sorts keys by natural ordering or comparator."
    },
    {
      "q": "Which checks for another element?",
      "o": [
        "next()",
        "None of these",
        "hasNext()"
      ],
      "a": 2,
      "why": "Iterator traverses a collection with hasNext and next; supported remove removes the last returned element."
    },
    {
      "q": "How do you traverse map entries?",
      "o": [
        "None of these",
        "entrySet()",
        "Map directly"
      ],
      "a": 1,
      "why": "Enhanced for visits each element of an Iterable."
    },
    {
      "q": "Which counts occurrences?",
      "o": [
        "Collections.frequency()",
        "Collection.frequency()",
        "None of these"
      ],
      "a": 0,
      "why": "Collections provides static algorithms for collections, including sort, reverse and frequency."
    },
    {
      "q": "Which comparator reverses natural order?",
      "o": [
        "Collections.frequency()",
        "None of these",
        "Collections.reverseOrder()"
      ],
      "a": 2,
      "why": "Sort a mutable list using natural order or a comparator."
    },
    {
      "q": "Which method defines natural ordering?",
      "o": [
        "None of these",
        "compareTo()",
        "compare()"
      ],
      "a": 1,
      "why": "Comparable defines a class natural ordering with compareTo."
    },
    {
      "q": "Which interface defines external ordering?",
      "o": [
        "Comparator",
        "Comparable",
        "None of these"
      ],
      "a": 0,
      "why": "Comparator defines an external ordering using compare."
    },
    {
      "q": "Which is valid?",
      "o": [
        "List<int>",
        "None of these",
        "List<Integer>"
      ],
      "a": 2,
      "why": "Generics parameterize types and enforce type safety at compile time."
    }
  ],
  "drills": [
    {
      "prompt": "Write the syntax for ArrayList from memory.",
      "answer": "ArrayList<String> a = new ArrayList<>();"
    },
    {
      "prompt": "Write the syntax for HashSet from memory.",
      "answer": "Set<Integer> s = new HashSet<>();"
    },
    {
      "prompt": "Write the syntax for PriorityQueue from memory.",
      "answer": "Queue<Integer> q = new PriorityQueue<>();"
    },
    {
      "prompt": "Write the syntax for Iterators from memory.",
      "answer": "Iterator<String> it = list.iterator();"
    },
    {
      "prompt": "Write the syntax for Generics Introduction from memory.",
      "answer": "List<String> list = new ArrayList<>();"
    }
  ]
};
