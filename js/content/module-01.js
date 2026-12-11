/* Module 1: Setting the Environment — lesson content (Java SE 8). */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
'm1-l1': {
  objectives: ['Explain what a program and a programming language are', 'Describe how Java code becomes a running program', 'Recognize the basic shape of a Java program'],
  intro: '<p>A <strong>program</strong> is a list of instructions a computer follows, step by step. Computers only understand machine code (ones and zeros), so we write instructions in a <strong>programming language</strong> that humans can read, then a tool translates it.</p><p>Java is one of those languages. You write Java in a <code>.java</code> file, the <strong>compiler</strong> (<code>javac</code>) translates it into <strong>bytecode</strong> (a <code>.class</code> file), and the <strong>Java Virtual Machine</strong> (JVM) runs that bytecode.</p>',
  why: '<p>Java runs banking systems, Android apps, school enrollment systems and huge websites. Learning it teaches habits that carry over to almost every other language: clear structure, strict rules, and thinking in steps.</p>',
  syntax: 'public class ClassName {\n    public static void main(String[] args) {\n        // your instructions go here\n    }\n}',
  breakdown: [['public class ClassName', 'Every Java program lives inside a class. The file must be named <code>ClassName.java</code>.'], ['{ }', 'Curly braces mark where a block starts and ends.'], ['public static void main(String[] args)', 'The starting point. Java begins running here.'], ['// ...', 'A comment. Java ignores it; it’s a note for humans.']],
  example: 'public class Welcome {\n    public static void main(String[] args) {\n        System.out.println("Welcome to Java!");\n        System.out.println("Let\'s learn step by step.");\n    }\n}',
  lines: [['public class Welcome {', 'Creates a class named Welcome. The file must be saved as Welcome.java.'], ['public static void main(String[] args) {', 'The main method, where the program starts.'], ['System.out.println("Welcome to Java!");', 'Prints the text inside the quotes, then moves to a new line.'], ['System.out.println("Let\'s learn step by step.");', 'Runs second, because Java executes statements from top to bottom.'], ['} }', 'Close the main method, then the class.']],
  output: "Welcome to Java!\nLet's learn step by step.",
  practical: { text: 'Real programs are still just instructions in order. A store receipt header, for example:', code: 'public class Receipt {\n    public static void main(String[] args) {\n        System.out.println("== Rokui School Supplies ==");\n        System.out.println("Thank you for shopping!");\n    }\n}' },
  mistakes: ['Saving the file with a different name than the class (class <code>Welcome</code> in <code>welcome.java</code>). Java is case-sensitive.', 'Forgetting the semicolon <code>;</code> at the end of a statement.', 'Missing a closing brace <code>}</code>, which causes “reached end of file while parsing”.', 'Typing <code>system.out.println</code> with a lowercase s.'],
  guided: { task: 'Write a program named <code>MyIntro</code> that prints your name on one line and your goal on the next.', hints: ['Start with <code>public class MyIntro {</code>', 'Inside the class, add the main method exactly as in the syntax.', 'Use two <code>System.out.println("...");</code> lines.'] },
  independent: { task: 'Write a program named <code>ThreeLines</code> that prints three lines: “Java”, “is”, “fun”, each on its own line.', solution: 'public class ThreeLines {\n    public static void main(String[] args) {\n        System.out.println("Java");\n        System.out.println("is");\n        System.out.println("fun");\n    }\n}' },
  quiz: [
    { q: 'What does the Java compiler (javac) produce?', o: ['Machine code', 'Bytecode in a .class file', 'A .java file', 'An HTML page'], a: 1, why: 'javac turns .java source into bytecode. The JVM then runs the bytecode, which is why it’s not machine code directly.' },
    { q: 'Where does a Java program start running?', o: ['The first line of the file', 'The class name', 'The main method', 'The last method'], a: 2, why: 'The JVM looks for <code>public static void main(String[] args)</code> and starts there.' },
    { q: 'A class named Welcome must be saved as…', o: ['welcome.java', 'Welcome.class', 'Welcome.java', 'Any name'], a: 2, why: 'A public class must match its file name exactly, including capital letters. .class files are created by the compiler, not by you.' }
  ],
  drill: { prompt: 'Type the main method header from memory.', answer: 'public static void main(String[] args)' },
  recap: ['A program is a set of instructions run in order.', 'Java source (.java) → javac → bytecode (.class) → JVM runs it.', 'Every program needs a class and a main method.', 'Statements end with a semicolon; blocks use curly braces.'],
  mastery: ['I can explain the path from .java file to running program.', 'I can write the class and main method skeleton without looking.', 'I know why the file name must match the class name.']
},
'm1-l2': {
  objectives: ['Define Java as both a language and a platform', 'Explain “write once, run anywhere”', 'Name where Java is used today'],
  intro: '<p><strong>Java</strong> is a general-purpose, object-oriented programming language, and also a <strong>platform</strong>: the language plus the JVM and a big library of ready-made code.</p><p>Because the JVM exists for Windows, macOS and Linux, the same bytecode runs on all of them. That idea is called <strong>Write Once, Run Anywhere</strong> (WORA).</p>',
  why: '<p>Knowing that Java is a platform explains why you install a JDK, why programs need a JVM to run, and why your TESDA Java SE 8 code works on any classmate’s computer.</p>',
  syntax: 'System.out.println(value);   // print and go to a new line\nSystem.out.print(value);     // print and stay on the same line',
  breakdown: [['System', 'A built-in class from the Java library.'], ['out', 'The standard output (your console screen).'], ['println', 'Prints, then adds a new line. <code>print</code> does not add the new line.'], ['value', 'What to print: text in double quotes, a number, or a calculation.']],
  example: 'public class AboutJava {\n    public static void main(String[] args) {\n        System.out.print("Java is ");\n        System.out.println("a language and a platform.");\n        System.out.println(8);\n        System.out.println(2 + 6);\n    }\n}',
  lines: [['System.out.print("Java is ");', 'Prints text but stays on the same line (note the space at the end).'], ['System.out.println("a language and a platform.");', 'Continues the same line, then moves down.'], ['System.out.println(8);', 'Numbers don’t need quotes.'], ['System.out.println(2 + 6);', 'Without quotes, Java calculates first, so it prints 8, not “2 + 6”.']],
  output: 'Java is a language and a platform.\n8\n8',
  practical: { text: 'Java is used in Android apps, banking, and enterprise systems. A small console menu, like ones you’ll build later:', code: 'public class Menu {\n    public static void main(String[] args) {\n        System.out.println("1. Add Student");\n        System.out.println("2. View Students");\n        System.out.println("3. Exit");\n        System.out.print("Choose an option: ");\n    }\n}' },
  mistakes: ['Confusing Java with JavaScript. They are different languages with different uses.', 'Putting numbers in quotes when you want math: <code>"2 + 6"</code> prints the text, not 8.', 'Using <code>print</code> when you wanted each item on its own line.'],
  guided: { task: 'Print “Java SE 8” on one line using two separate print statements: one for “Java ” and one for “SE 8”.', hints: ['The first one should be <code>print</code>, not <code>println</code>.', 'Remember the space after “Java”.'] },
  independent: { task: 'Write <code>Sum</code> that prints the text “10 + 5 = ” followed by the calculated result on the same line.', solution: 'public class Sum {\n    public static void main(String[] args) {\n        System.out.print("10 + 5 = ");\n        System.out.println(10 + 5);\n    }\n}' },
  quiz: [
    { q: 'What makes Java “Write Once, Run Anywhere”?', o: ['It compiles to machine code for every OS', 'Bytecode runs on any computer with a JVM', 'It runs inside web browsers', 'It doesn’t need compiling'], a: 1, why: 'The same bytecode runs on any JVM. Machine code would be tied to one OS, and Java does need compiling.' },
    { q: 'What does System.out.println(3 + 4); print?', o: ['3 + 4', '34', '7', 'An error'], a: 2, why: 'With no quotes, Java evaluates the math first. “34” would happen only with text joining, which comes later.' },
    { q: 'Which is true about Java and JavaScript?', o: ['They are the same language', 'JavaScript is Java for browsers', 'They are different languages', 'Java is older JavaScript'], a: 2, why: 'They share part of a name but are separate languages with different rules and uses.' }
  ],
  drill: { prompt: 'Type the statement that prints Hello and then moves to a new line.', answer: 'System.out.println("Hello");' },
  recap: ['Java is a language plus a platform (JVM + libraries).', 'Bytecode runs anywhere a JVM exists.', '<code>println</code> adds a new line; <code>print</code> doesn’t.', 'Text goes in double quotes; math goes without quotes.'],
  mastery: ['I can explain WORA in my own words.', 'I know the difference between print and println.', 'I can predict output when numbers are or aren’t in quotes.']
},
'm1-l3': {
  objectives: ['Summarize the history of Java', 'List Java’s main features', 'Connect each feature to what it means for you'],
  intro: '<p>Java was created by <strong>James Gosling</strong> and his team at <strong>Sun Microsystems</strong>, starting in 1991 (first called “Oak”). Java 1.0 was released in <strong>1995</strong>. Oracle bought Sun in 2010. <strong>Java SE 8</strong> came out in 2014 and added lambdas and the Stream API; it’s still widely used and is the version for your exam.</p><p>Key features: <strong>simple</strong>, <strong>object-oriented</strong>, <strong>platform-independent</strong>, <strong>secure</strong>, <strong>robust</strong> (strong type checking and automatic memory management), <strong>multithreaded</strong>, and <strong>high performance</strong> through JIT compilation.</p>',
  why: '<p>Exam questions often ask for Java’s features and who created it. More importantly, the features explain Java’s strict rules: “robust” is why the compiler stops you from mixing up types.</p>',
  syntax: 'System.getProperty("java.version")   // which Java version is running\nSystem.getProperty("os.name")        // which operating system',
  breakdown: [['System.getProperty(...)', 'Asks the JVM for information about where the program is running.'], ['"java.version"', 'Returns the Java version, like 1.8.0_401 for Java 8.'], ['"os.name"', 'Returns the operating system, like Windows 11.']],
  example: 'public class Platform {\n    public static void main(String[] args) {\n        System.out.println("Java version: " + System.getProperty("java.version"));\n        System.out.println("Running on: " + System.getProperty("os.name"));\n    }\n}',
  lines: [['"Java version: " + System.getProperty("java.version")', 'The <code>+</code> joins the text with the value Java returns.'], ['System.getProperty("os.name")', 'The same .class file gives a different answer on each OS. That’s platform independence you can see.']],
  output: 'Java version: 1.8.0_401\nRunning on: Windows 11\n(Your numbers depend on your computer and JDK.)',
  practical: { text: '“Robust” in action: Java refuses to compile code that mixes types incorrectly, catching mistakes before the program ever runs.', code: 'public class Robust {\n    public static void main(String[] args) {\n        int age = 20;\n        // age = "twenty";   // compile error: String cannot be converted to int\n        System.out.println(age);\n    }\n}' },
  mistakes: ['Saying Java is “platform independent” because it compiles to machine code. It’s because of bytecode and the JVM.', 'Mixing up the creator: James Gosling at Sun Microsystems, not Oracle.', 'Thinking Java SE 8 is outdated and useless. Many companies still run it.'],
  guided: { task: 'Run the Platform example in IntelliJ, then add a line printing the user’s name with <code>"user.name"</code>.', hints: ['Copy the pattern of the os.name line.', 'Use <code>System.getProperty("user.name")</code>.'] },
  independent: { task: 'Write <code>JavaFacts</code> that prints three facts: the creator, the first release year, and one feature.', solution: 'public class JavaFacts {\n    public static void main(String[] args) {\n        System.out.println("Creator: James Gosling (Sun Microsystems)");\n        System.out.println("First release: 1995");\n        System.out.println("Feature: platform independent");\n    }\n}' },
  quiz: [
    { q: 'Who created Java?', o: ['Bill Gates', 'James Gosling', 'Dennis Ritchie', 'Brendan Eich'], a: 1, why: 'Gosling led the Java team at Sun. Ritchie created C and Eich created JavaScript.' },
    { q: 'What was Java originally called?', o: ['Coffee', 'Oak', 'Green', 'Pine'], a: 1, why: 'It was named Oak (after a tree outside Gosling’s office); “Green” was the project name.' },
    { q: 'Which feature describes Java’s automatic memory management and strict type checking?', o: ['Portable', 'Robust', 'Multithreaded', 'Distributed'], a: 1, why: 'Robust means Java is designed to avoid crashes: garbage collection plus strict checks. Multithreaded is about running tasks at the same time.' }
  ],
  drill: { prompt: 'Type the expression that returns the running Java version.', answer: 'System.getProperty("java.version")' },
  recap: ['Created by James Gosling at Sun Microsystems; released 1995.', 'Java SE 8 (2014) is the version for your exam.', 'Features: simple, OOP, platform-independent, secure, robust, multithreaded, high performance.', 'Platform independence comes from bytecode + JVM.'],
  mastery: ['I can name Java’s creator and release year.', 'I can list at least five features and explain two of them.', 'I can explain why the same program prints a different os.name on different computers.']
}
});

/* Module 1, lessons 4–7 */
Object.assign(window.LESSON_CONTENT, {
'm1-l4': {
  objectives: ['Explain what Java SE is', 'Tell Java SE apart from Java EE and Java ME', 'Name core Java SE packages you will use'],
  intro: '<p>Java comes in editions. <strong>Java SE</strong> (Standard Edition) is the core: the language, the JVM, and the standard library (Strings, Math, collections, exceptions, JDBC). <strong>Java EE</strong> (now Jakarta EE) adds tools for big web servers. <strong>Java ME</strong> was for small devices. Everything in your 26 modules is Java SE 8.</p>',
  why: '<p>When a job post or exam says “Java SE 8”, it means this core. Master SE first; every other edition is built on top of it.</p>',
  syntax: 'import java.util.Scanner;   // a class from the java.util package\n// java.lang (String, Math, System) is imported automatically',
  breakdown: [['import', 'Tells Java you want to use a class from another package.'], ['java.util', 'A Java SE package with utilities like Scanner, ArrayList, HashMap.'], ['java.lang', 'Imported for you automatically. That’s why String and Math work without an import.']],
  example: 'public class CoreDemo {\n    public static void main(String[] args) {\n        String edition = "Java SE";\n        System.out.println(edition + " " + 8);\n        System.out.println(Math.max(10, 25));\n    }\n}',
  lines: [['String edition = "Java SE";', 'String comes from java.lang, so no import is needed.'], ['System.out.println(edition + " " + 8);', 'Joins text and a number into “Java SE 8”.'], ['Math.max(10, 25)', 'Math is also from java.lang. Returns the larger number.']],
  output: 'Java SE 8\n25',
  practical: { text: 'Reading keyboard input uses Scanner from java.util, so it needs an import:', code: 'import java.util.Scanner;\n\npublic class AskName {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Your name: ");\n        String name = sc.nextLine();\n        System.out.println("Hi, " + name);\n    }\n}' },
  mistakes: ['Thinking Java SE is a different language from “Java”. It’s the standard core of Java.', 'Forgetting <code>import java.util.Scanner;</code>, which gives “cannot find symbol: Scanner”.', 'Importing java.lang classes. It works, but it isn’t needed.'],
  guided: { task: 'Write <code>Bigger</code> that prints the larger of 42 and 17 using Math.', hints: ['Math is in java.lang, so no import.', 'Use <code>System.out.println(Math.max(42, 17));</code>'] },
  independent: { task: 'Write <code>Greet</code> that asks for the user’s city with Scanner and prints “You live in [city]”.', solution: 'import java.util.Scanner;\n\npublic class Greet {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("City: ");\n        String city = sc.nextLine();\n        System.out.println("You live in " + city);\n    }\n}' },
  quiz: [
    { q: 'What does SE stand for in Java SE?', o: ['Secure Edition', 'Standard Edition', 'Server Edition', 'Simple Edition'], a: 1, why: 'Standard Edition is the core platform. Server-side tools belong to Java EE.' },
    { q: 'Which package is imported automatically?', o: ['java.util', 'java.io', 'java.lang', 'java.sql'], a: 2, why: 'java.lang holds String, Math and System, so Java imports it for you. The others need import statements.' },
    { q: 'Scanner belongs to which package?', o: ['java.lang', 'java.util', 'java.text', 'java.net'], a: 1, why: 'Scanner is in java.util, which is why it needs <code>import java.util.Scanner;</code>.' }
  ],
  drill: { prompt: 'Type the import statement for Scanner.', answer: 'import java.util.Scanner;' },
  recap: ['Java SE = language + JVM + standard library.', 'EE is for enterprise servers; ME was for small devices.', 'java.lang is automatic; other packages need import.'],
  mastery: ['I can explain what Java SE includes.', 'I know when an import is needed.', 'I can write the Scanner import from memory.']
},
'm1-l5': {
  objectives: ['Define JDK, JRE and JVM', 'Explain how they fit inside each other', 'Know which one you need to write code vs. run code'],
  intro: '<p>Think of three nested boxes:</p><ul><li><strong>JVM</strong> (Java Virtual Machine) runs bytecode and translates it for your OS.</li><li><strong>JRE</strong> (Java Runtime Environment) = JVM + the standard libraries. Enough to <em>run</em> Java programs.</li><li><strong>JDK</strong> (Java Development Kit) = JRE + development tools like <code>javac</code> (compiler), <code>java</code> (launcher) and <code>javadoc</code>. Needed to <em>write</em> programs.</li></ul><p>So: <strong>JDK ⊃ JRE ⊃ JVM</strong>.</p>',
  why: '<p>This is one of the most common exam and interview questions. It also explains setup errors: if <code>javac</code> isn’t found, you only have a JRE or your JDK path isn’t set.</p>',
  syntax: 'javac Hello.java   // JDK tool: compile source into bytecode\njava Hello         // runs Hello.class on the JVM (no .class extension)',
  breakdown: [['javac', 'The compiler, only included in the JDK.'], ['Hello.java', 'Your source file. javac needs the extension.'], ['java Hello', 'Starts the JVM and runs the class. Type the class name only.']],
  example: 'public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Compiled by javac, run by the JVM");\n    }\n}',
  lines: [['javac Hello.java', 'Creates Hello.class (bytecode) in the same folder.'], ['java Hello', 'The JVM loads Hello.class, finds main, and runs it.']],
  output: 'Compiled by javac, run by the JVM',
  practical: { text: 'Check which tools you have in Command Prompt. If both show a version, your JDK is ready:', code: 'java -version\njavac -version' },
  mistakes: ['Typing <code>java Hello.class</code>. Use the class name only: <code>java Hello</code>.', 'Saying the JVM compiles your code. javac compiles; the JVM runs bytecode.', 'Installing only a JRE and expecting to compile.'],
  guided: { task: 'Draw the three nested boxes on paper and write one sentence for what each adds.', hints: ['Start with the innermost: JVM.', 'Each outer box = the inner box + something extra.'] },
  independent: { task: 'Write the two commands that compile and run a file named <code>Store.java</code>.', solution: 'javac Store.java\njava Store' },
  quiz: [
    { q: 'Which one includes the compiler javac?', o: ['JVM', 'JRE', 'JDK', 'All three'], a: 2, why: 'Only the JDK has development tools. The JRE can run programs but not compile them.' },
    { q: 'What does the JVM run?', o: ['.java files', 'Bytecode (.class)', 'Machine code', 'HTML'], a: 1, why: 'The JVM runs bytecode and translates it for the OS. .java files must be compiled first.' },
    { q: 'Which is correct?', o: ['JVM ⊃ JRE ⊃ JDK', 'JDK ⊃ JRE ⊃ JVM', 'JRE ⊃ JDK ⊃ JVM', 'They are unrelated'], a: 1, why: 'The JDK contains the JRE, which contains the JVM.' }
  ],
  drill: { prompt: 'Type the formula showing how JDK, JRE and JVM relate (use + signs).', answer: 'JDK = JRE + development tools; JRE = JVM + libraries' },
  recap: ['JVM runs bytecode.', 'JRE = JVM + libraries (run only).', 'JDK = JRE + tools like javac (write and run).', '<code>javac File.java</code> then <code>java File</code>.'],
  mastery: ['I can explain JDK, JRE and JVM without notes.', 'I know which one I need to write programs.', 'I can write the compile and run commands.']
},
'm1-l6': {
  objectives: ['Download and install a JDK 8 on Windows', 'Keep JDK 8 alongside a newer JDK', 'Verify the installation'],
  intro: '<p>To install JDK 8 on Windows:</p><ol><li>Download a JDK 8 installer for Windows x64. Free options include <strong>Eclipse Temurin 8</strong> (adoptium.net) or Oracle JDK 8 (needs an Oracle account).</li><li>Run the installer and note the folder, e.g. <code>C:\\Program Files\\Eclipse Adoptium\\jdk-8.0.xxx</code>.</li><li>Open a <strong>new</strong> Command Prompt and run <code>java -version</code>.</li></ol><p>You can keep several JDKs installed. In IntelliJ you choose one per project: <strong>File → Project Structure → SDK</strong>.</p>',
  why: '<p>Your exam targets Java SE 8. Newer JDKs accept code Java 8 doesn’t (like <code>var</code>), so practicing on JDK 8 keeps you from learning features that would be wrong on the exam.</p>',
  syntax: 'java -version\njavac -version',
  breakdown: [['java -version', 'Shows the runtime version. Java 8 shows as 1.8.0_xxx.'], ['javac -version', 'Shows the compiler version. If this fails, the JDK’s bin folder isn’t on PATH (next lesson).']],
  example: 'public class VersionCheck {\n    public static void main(String[] args) {\n        System.out.println("Running Java " + System.getProperty("java.version"));\n    }\n}',
  lines: [['System.getProperty("java.version")', 'Confirms from inside a program which JDK IntelliJ actually used.']],
  output: 'Running Java 1.8.0_401\n(The exact update number depends on your download.)',
  practical: { text: 'This compiles in JDK 10+ but fails in Java 8, which is why the exam JDK matters:', code: '// Java 10+ only, NOT valid in Java SE 8:\n// var count = 5;\n\n// Java SE 8:\nint count = 5;' },
  mistakes: ['Checking <code>java -version</code> in a Command Prompt opened before installing. Open a new one.', 'Installing a 32-bit JDK on 64-bit Windows.', 'Leaving the IntelliJ project on JDK 21 while studying for a Java 8 exam.'],
  guided: { task: 'Install JDK 8 and set it as the SDK for a new IntelliJ project.', hints: ['In IntelliJ: File → Project Structure → Project → SDK → Add SDK → JDK, then pick the JDK 8 folder.', 'Also set Language level to 8.', 'Run VersionCheck to confirm 1.8.'] },
  independent: { task: 'Write the command you’d type to check the compiler version, and what Java 8 output starts with.', solution: 'javac -version\n// Output starts with: javac 1.8.0' },
  quiz: [
    { q: 'How does Java 8 usually appear in java -version?', o: ['8.0.0', '1.8.0_xxx', 'SE8', '18.0'], a: 1, why: 'Java 8 and earlier used the 1.x numbering. From Java 9 on, the number shows directly.' },
    { q: 'Can JDK 8 and JDK 21 be installed on one PC?', o: ['No, they conflict', 'Yes, choose one per project', 'Only on Linux', 'Only with a JRE'], a: 1, why: 'Multiple JDKs can coexist. IntelliJ lets each project pick its SDK.' },
    { q: 'Why practice on JDK 8 for a Java SE 8 exam?', o: ['It’s faster', 'Newer JDKs allow features Java 8 rejects', 'IntelliJ requires it', 'Java 21 can’t print'], a: 1, why: 'Features like <code>var</code> work in newer JDKs but are errors in Java 8.' }
  ],
  drill: { prompt: 'Type the two commands that verify a JDK installation.', answer: 'java -version\njavac -version' },
  recap: ['Install a JDK 8 (e.g. Temurin 8) for Windows x64.', 'Verify with java -version and javac -version in a new terminal.', 'Set the IntelliJ project SDK and language level to 8.'],
  mastery: ['JDK 8 is installed on my computer.', 'My IntelliJ project uses JDK 8.', 'I can verify my Java version two ways.']
},
'm1-l7': {
  objectives: ['Explain JAVA_HOME and PATH', 'Set them on Windows', 'Fix “javac is not recognized”'],
  intro: '<p><strong>Environment variables</strong> are settings Windows shares with every program.</p><ul><li><strong>JAVA_HOME</strong> points to your JDK folder. Many tools (Maven, Gradle, servers) read it.</li><li><strong>PATH</strong> is the list of folders Windows searches when you type a command. Adding <code>%JAVA_HOME%\\bin</code> lets you type <code>javac</code> anywhere.</li></ul><p>Steps: Start → “Edit the system environment variables” → Environment Variables → New (System) <code>JAVA_HOME</code> = your JDK folder → edit <code>Path</code> → New → <code>%JAVA_HOME%\\bin</code> → move it to the top → OK → open a new Command Prompt.</p>',
  why: '<p>Without PATH, the command line can’t find javac or java, and you’ll see <em>“\'javac\' is not recognized as an internal or external command”</em>. IntelliJ works without it, but the command line and your exam lab may not.</p>',
  syntax: 'JAVA_HOME = C:\\Program Files\\Eclipse Adoptium\\jdk-8.0.xxx\nPath      += %JAVA_HOME%\\bin',
  breakdown: [['JAVA_HOME', 'The JDK folder itself, not the bin folder.'], ['%JAVA_HOME%', 'Windows replaces this with the variable’s value.'], ['\\bin', 'The folder where javac.exe and java.exe live.']],
  example: 'echo %JAVA_HOME%\nwhere javac\njavac -version',
  lines: [['echo %JAVA_HOME%', 'Prints the folder. If it prints %JAVA_HOME% literally, the variable isn’t set.'], ['where javac', 'Shows which javac.exe Windows finds first. Useful with several JDKs.'], ['javac -version', 'Confirms the compiler works from any folder.']],
  output: 'C:\\Program Files\\Eclipse Adoptium\\jdk-8.0.xxx\nC:\\Program Files\\Eclipse Adoptium\\jdk-8.0.xxx\\bin\\javac.exe\njavac 1.8.0_xxx',
  practical: { text: 'With two JDKs installed, the one listed first in Path wins. Switching to JDK 8 means pointing JAVA_HOME at it and keeping <code>%JAVA_HOME%\\bin</code> above other Java entries.', code: 'where java\n// If a JDK 21 path is listed first, move %JAVA_HOME%\\bin higher in Path' },
  mistakes: ['Setting JAVA_HOME to the bin folder. It should be the JDK folder.', 'Testing in an old Command Prompt window. Changes only apply to new windows.', 'Deleting the whole Path value instead of adding a new entry.'],
  guided: { task: 'Set JAVA_HOME and Path on your PC, then run the three check commands.', hints: ['Search Windows for “environment variables”.', 'Use System variables, not User, if you’re the computer’s admin.', 'Close and reopen Command Prompt before testing.'] },
  independent: { task: 'Write what JAVA_HOME and the Path entry should be if your JDK is in <code>C:\\Java\\jdk1.8.0_401</code>.', solution: 'JAVA_HOME = C:\\Java\\jdk1.8.0_401\nPath entry = %JAVA_HOME%\\bin' },
  quiz: [
    { q: 'What should JAVA_HOME point to?', o: ['The bin folder', 'The JDK folder', 'Your project folder', 'java.exe'], a: 1, why: 'JAVA_HOME is the JDK root. Tools add \\bin themselves, and you add it to Path.' },
    { q: '“javac is not recognized” usually means…', o: ['Your code has a bug', 'The JDK bin folder isn’t on PATH', 'The JVM crashed', 'The file is too big'], a: 1, why: 'Windows can’t find javac.exe. It isn’t a code error; your program hasn’t even compiled yet.' },
    { q: 'After editing Path, you should…', o: ['Reinstall Java', 'Open a new Command Prompt', 'Restart IntelliJ’s project', 'Nothing'], a: 1, why: 'Already-open windows keep the old values. A new window reads the updated ones.' }
  ],
  drill: { prompt: 'Type the Path entry that uses JAVA_HOME.', answer: '%JAVA_HOME%\\bin' },
  recap: ['JAVA_HOME = JDK folder.', 'Add %JAVA_HOME%\\bin to Path.', 'Open a new terminal to test.', 'Use <code>where javac</code> to see which JDK wins.'],
  mastery: ['javac -version works in any folder on my PC.', 'I can explain JAVA_HOME vs PATH.', 'I can fix “javac is not recognized”.']
}
});

/* Module 1, lessons 8–11 */
Object.assign(window.LESSON_CONTENT, {
'm1-l8': {
  objectives: ['Name the main tools inside the JDK bin folder', 'Know what javac, java, javadoc and jar do', 'Generate documentation from comments'],
  intro: '<p>Open your JDK’s <code>bin</code> folder and you’ll find small programs. The four you’ll meet most:</p><ul><li><strong>javac</strong>: compiles .java into .class.</li><li><strong>java</strong>: starts the JVM and runs a class.</li><li><strong>javadoc</strong>: builds HTML documentation from <code>/** */</code> comments.</li><li><strong>jar</strong>: packs many .class files into one .jar file to share or run.</li></ul>',
  why: '<p>IDEs call these tools for you behind the scenes. Knowing them means you can still compile and run when an IDE breaks, and you’ll understand the build messages you see.</p>',
  syntax: '/**\n * Describes the class or method below.\n * @param name what this parameter means\n */',
  breakdown: [['/** ... */', 'A documentation comment. javadoc reads these; normal <code>//</code> and <code>/* */</code> comments are ignored.'], ['@param', 'A javadoc tag describing a method parameter.'], ['@return', 'Describes what a method gives back.']],
  example: '/**\n * Prints a greeting for the store.\n */\npublic class Greeter {\n    /**\n     * Program entry point.\n     * @param args command-line arguments (not used)\n     */\n    public static void main(String[] args) {\n        // a normal comment: javadoc ignores this\n        System.out.println("Hello from Greeter");\n    }\n}',
  lines: [['/** Prints a greeting... */', 'Documents the class. It appears on the generated HTML page.'], ['@param args ...', 'Documents the main method’s parameter.'], ['// a normal comment', 'For readers of the code only; not in the docs.']],
  output: 'Hello from Greeter',
  practical: { text: 'Build docs and a runnable jar from Command Prompt:', code: 'javac Greeter.java\njavadoc -d docs Greeter.java\njar cfe greeter.jar Greeter Greeter.class\njava -jar greeter.jar' },
  mistakes: ['Writing <code>/* */</code> and expecting javadoc to read it. It needs two asterisks: <code>/**</code>.', 'Running <code>java -jar</code> on a jar with no main class set (the <code>e</code> option sets it).', 'Thinking IntelliJ replaces the JDK. IntelliJ uses the JDK’s tools.'],
  guided: { task: 'Add a javadoc comment to one of your earlier programs and run <code>javadoc -d docs YourFile.java</code>. Open docs/index.html.', hints: ['Put the <code>/** */</code> comment directly above the class.', 'The -d option chooses the output folder.'] },
  independent: { task: 'Write a class <code>Shop</code> with a javadoc comment on the class and main, printing “Shop open”.', solution: '/**\n * A tiny shop program.\n */\npublic class Shop {\n    /**\n     * Starts the program.\n     * @param args not used\n     */\n    public static void main(String[] args) {\n        System.out.println("Shop open");\n    }\n}' },
  quiz: [
    { q: 'Which tool creates HTML documentation?', o: ['javac', 'jar', 'javadoc', 'java'], a: 2, why: 'javadoc reads <code>/** */</code> comments. jar only packages files.' },
    { q: 'Which comment does javadoc read?', o: ['// note', '/* note */', '/** note */', '# note'], a: 2, why: 'Only comments starting with two asterisks are doc comments. <code>#</code> isn’t a Java comment at all.' },
    { q: 'What does the jar tool do?', o: ['Compiles code', 'Packages class files into one file', 'Debugs code', 'Installs the JDK'], a: 1, why: 'A .jar is a zip-like bundle of classes. Compiling is javac’s job.' }
  ],
  drill: { prompt: 'Type the four main JDK tools, separated by commas.', answer: 'javac, java, javadoc, jar' },
  recap: ['javac compiles, java runs.', 'javadoc builds docs from /** */ comments.', 'jar bundles classes into one file.'],
  mastery: ['I can say what each of the four tools does.', 'I can write a javadoc comment with @param.', 'I know which comment types javadoc ignores.']
},
'm1-l9': {
  objectives: ['Explain what an IDE is', 'Compare common Java IDEs', 'Create and run a project in IntelliJ IDEA'],
  intro: '<p>An <strong>IDE</strong> (Integrated Development Environment) puts an editor, compiler, runner and debugger in one window. Popular Java IDEs: <strong>IntelliJ IDEA</strong> (Community Edition is free), <strong>Eclipse</strong>, <strong>NetBeans</strong>, and VS Code with Java extensions.</p><p>An IDE shows red underlines for errors as you type, suggests code, and runs your program with one click.</p>',
  why: '<p>IDEs make you faster, but for muscle memory, type code yourself instead of accepting every suggestion. Exams and lab tests may give you a plain editor.</p>',
  syntax: 'psvm + Tab  →  public static void main(String[] args) { }\nsout + Tab  →  System.out.println();',
  breakdown: [['psvm', 'IntelliJ shortcut that writes the main method.'], ['sout', 'IntelliJ shortcut that writes a println statement.'], ['Shift + F10', 'Runs the current program (Windows).']],
  example: 'public class FirstProject {\n    public static void main(String[] args) {\n        System.out.println("Running inside IntelliJ");\n    }\n}',
  lines: [['public class FirstProject {', 'IntelliJ creates the file FirstProject.java for you when you add a class.'], ['System.out.println(...)', 'The output appears in the Run panel at the bottom.']],
  output: 'Running inside IntelliJ\n\nProcess finished with exit code 0',
  practical: { text: 'Steps in IntelliJ: New Project → Java → choose JDK 8 → Create. Right-click the <code>src</code> folder → New → Java Class → name it → type psvm, Tab → type sout, Tab → Shift + F10.', code: '// exit code 0 means the program ended normally\n// a non-zero exit code means it ended with an error' },
  mistakes: ['Creating the class outside the <code>src</code> folder, so IntelliJ won’t run it.', 'Relying on psvm and sout so much you can’t type them by hand.', 'Ignoring red underlines. Hover over them to read the error.'],
  guided: { task: 'Create a new IntelliJ project named JavaAcademy using JDK 8 and run FirstProject.', hints: ['Pick JDK 8 in the New Project window.', 'Add the class under src.', 'Press Shift + F10 or the green Run arrow.'] },
  independent: { task: 'Without psvm or sout, type and run a class <code>NoShortcuts</code> that prints “Typed by hand”.', solution: 'public class NoShortcuts {\n    public static void main(String[] args) {\n        System.out.println("Typed by hand");\n    }\n}' },
  quiz: [
    { q: 'What does IDE stand for?', o: ['Internal Debug Engine', 'Integrated Development Environment', 'Interactive Data Editor', 'Installed Developer Edition'], a: 1, why: 'It integrates editor, compiler, runner and debugger in one tool.' },
    { q: 'In IntelliJ, what does typing sout then Tab create?', o: ['The main method', 'System.out.println();', 'A new class', 'A comment'], a: 1, why: 'sout expands to a print statement. psvm is the one that creates main.' },
    { q: '“exit code 0” means…', o: ['The program crashed', 'The program ended normally', 'There were 0 lines of output', 'Compilation failed'], a: 1, why: 'Zero means success. Errors end with a non-zero code.' }
  ],
  drill: { prompt: 'Type what sout expands to (with nothing inside the parentheses).', answer: 'System.out.println();' },
  recap: ['An IDE combines editing, compiling, running and debugging.', 'IntelliJ shortcuts: psvm, sout, Shift + F10.', 'Type code by hand while learning to build muscle memory.'],
  mastery: ['I can create and run a project in an IDE.', 'I can write main and println without shortcuts.', 'I know what exit code 0 means.']
},
'm1-l10': {
  objectives: ['Write a complete Java program from scratch', 'Save it with the correct file name', 'Print text, numbers and joined values'],
  intro: '<p>Time to write your first full program yourself. Every Java program has the same three layers: a <strong>class</strong>, a <strong>main method</strong> inside it, and <strong>statements</strong> inside main.</p>',
  why: '<p>You’ll type this structure thousands of times. Getting it perfect now, without help, is the first piece of Java muscle memory.</p>',
  syntax: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}',
  breakdown: [['HelloWorld', 'Class names use PascalCase: every word starts with a capital letter.'], ['"Hello, World!"', 'A String literal: text inside double quotes.'], ['indentation', 'Four spaces per level. Java doesn’t require it, but it makes code readable.']],
  example: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n        System.out.println("My first Java program");\n        System.out.println("Year: " + 2026);\n    }\n}',
  lines: [['public class HelloWorld {', 'Saved as HelloWorld.java.'], ['System.out.println("Hello, World!");', 'The traditional first program output.'], ['System.out.println("Year: " + 2026);', 'Text + number joins them into one String: “Year: 2026”.']],
  output: 'Hello, World!\nMy first Java program\nYear: 2026',
  practical: { text: 'A simple ID card printout uses the same pattern:', code: 'public class IdCard {\n    public static void main(String[] args) {\n        System.out.println("Name:   Rokui");\n        System.out.println("Course: Java Programming NC III");\n        System.out.println("Batch:  " + 2026);\n    }\n}' },
  mistakes: ['Using single quotes for text: <code>\'Hello\'</code> is an error. Strings need double quotes.', 'Writing <code>Println</code> or <code>printIn</code> (capital i) instead of <code>println</code> (lowercase L).', 'Putting statements outside main.'],
  guided: { task: 'Type HelloWorld completely from memory, save as HelloWorld.java, and run it.', hints: ['Class first, then main, then the print statement.', 'Count your braces: two opening, two closing.'] },
  independent: { task: 'Write <code>Profile</code> that prints your name, your city and your favorite number (joined to text with +), each on its own line.', solution: 'public class Profile {\n    public static void main(String[] args) {\n        System.out.println("Name: Rokui");\n        System.out.println("City: Manila");\n        System.out.println("Favorite number: " + 8);\n    }\n}' },
  quiz: [
    { q: 'Which line correctly prints Hi?', o: ["System.out.println('Hi');", 'System.out.println("Hi")', 'System.out.println("Hi");', 'system.out.println("Hi");'], a: 2, why: 'Strings need double quotes, the statement needs a semicolon, and System starts with a capital S.' },
    { q: 'What does System.out.println("Age: " + 20); print?', o: ['Age: + 20', 'Age: 20', 'Age:20 ', 'An error'], a: 1, why: 'The + joins the String and the number. The space comes from inside the quotes.' },
    { q: 'Which class name follows Java convention?', o: ['helloworld', 'Hello_world', 'HelloWorld', 'HELLOWORLD'], a: 2, why: 'Class names use PascalCase. The others compile but break convention.' }
  ],
  drill: { prompt: 'Type the full HelloWorld program from memory.', answer: 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}' },
  recap: ['Class → main → statements.', 'Strings use double quotes.', '+ joins text with values.', 'Class names use PascalCase and match the file name.'],
  mastery: ['I can type HelloWorld from memory with no errors.', 'I can join text and numbers in println.', 'I know the naming rule for classes.']
},
'm1-l11': {
  objectives: ['Explain every word of the main method header', 'Know which parts can change and which can’t', 'Use command-line arguments'],
  intro: '<p><code>public static void main(String[] args)</code> is the entry point the JVM looks for. Each word has a job:</p><ul><li><strong>public</strong>: the JVM, outside your class, must be able to call it.</li><li><strong>static</strong>: it runs without creating an object first.</li><li><strong>void</strong>: it returns nothing.</li><li><strong>main</strong>: the exact name the JVM searches for.</li><li><strong>String[] args</strong>: an array of text values passed in when the program starts.</li></ul>',
  why: '<p>Exams love asking which variations of main are valid. Understanding each word now also prepares you for methods, static, and arrays later.</p>',
  syntax: 'public static void main(String[] args)\n// also valid: String args[]   or   String... args   or any parameter name',
  breakdown: [['String[] args', 'args is just a name. <code>String[] a</code> works too.'], ['String args[]', 'Old C-style array syntax, still valid.'], ['static public', 'Modifier order can swap; <code>static public void main</code> is valid.']],
  example: 'public class Args {\n    public static void main(String[] args) {\n        System.out.println("Arguments received: " + args.length);\n        if (args.length > 0) {\n            System.out.println("First: " + args[0]);\n        }\n    }\n}',
  lines: [['args.length', 'How many arguments were given.'], ['if (args.length > 0)', 'Only reads args[0] if there is one; otherwise it would crash.'], ['args[0]', 'The first argument. Arrays start at index 0.']],
  output: '> java Args Rokui Manila\nArguments received: 2\nFirst: Rokui',
  practical: { text: 'In IntelliJ, set arguments via Run → Edit Configurations → Program arguments. From Command Prompt:', code: 'javac Args.java\njava Args Rokui Manila' },
  mistakes: ['Writing <code>Main</code> with a capital M. The program compiles but won’t run: “main method not found”.', 'Leaving out <code>static</code> or <code>public</code>.', 'Reading <code>args[0]</code> with no arguments, causing ArrayIndexOutOfBoundsException.'],
  guided: { task: 'Run the Args example with your name and city as arguments.', hints: ['Command line: java Args YourName YourCity', 'In IntelliJ: Edit Configurations → Program arguments.'] },
  independent: { task: 'Write <code>Hello</code> that prints “Hello, NAME” using the first argument, or “Hello, guest” if none was given.', solution: 'public class Hello {\n    public static void main(String[] args) {\n        if (args.length > 0) {\n            System.out.println("Hello, " + args[0]);\n        } else {\n            System.out.println("Hello, guest");\n        }\n    }\n}' },
  quiz: [
    { q: 'Why is main static?', o: ['So it runs faster', 'So the JVM can call it without creating an object', 'So it can return a value', 'So it is private'], a: 1, why: 'No object exists when the program starts, so main must belong to the class itself.' },
    { q: 'Which main header is NOT a valid entry point?', o: ['public static void main(String[] a)', 'static public void main(String args[])', 'public static void Main(String[] args)', 'public static void main(String... args)'], a: 2, why: 'Java is case-sensitive; Main with a capital M is a different method. Renaming args and swapping modifier order are fine.' },
    { q: 'What is args.length when run as: java App one two three?', o: ['1', '2', '3', '4'], a: 2, why: 'The class name isn’t counted; only the three words after it are arguments.' }
  ],
  drill: { prompt: 'Type the main method header from memory.', answer: 'public static void main(String[] args)' },
  recap: ['public: callable by the JVM.', 'static: no object needed.', 'void: returns nothing.', 'String[] args: command-line arguments, index starts at 0.'],
  mastery: ['I can explain each word of the main header.', 'I can spot invalid main headers.', 'I can read command-line arguments safely.']
}
});

/* Module 1, lessons 12–14 */
Object.assign(window.LESSON_CONTENT, {
'm1-l12': {
  objectives: ['Compile and run Java from the command line', 'Tell compile-time errors from runtime errors', 'Read compiler error messages'],
  intro: '<p>Running Java is always two steps:</p><ol><li><strong>Compile</strong>: <code>javac Hello.java</code> checks your code and creates <code>Hello.class</code>. If there’s a mistake, no .class file is made.</li><li><strong>Run</strong>: <code>java Hello</code> loads the class into the JVM and runs main.</li></ol><p>Errors found in step 1 are <strong>compile-time errors</strong> (syntax, wrong types). Errors in step 2 are <strong>runtime errors</strong> (like dividing by zero): the code compiled, but failed while running.</p>',
  why: '<p>Knowing which step failed tells you where to look. A compile error points to a line number; a runtime error gives a stack trace showing where the program crashed.</p>',
  syntax: 'cd C:\\JavaPractice     // go to the folder with your file\njavac Hello.java        // step 1: compile\njava Hello              // step 2: run',
  breakdown: [['cd', 'Changes folder. javac must run in the folder that holds the .java file (or be given its path).'], ['Hello.java:3: error:', 'Compiler messages show file name, line number, then the problem.'], ['^', 'The caret points at where the compiler got confused.']],
  example: 'public class Broken {\n    public static void main(String[] args) {\n        System.out.println("Missing semicolon")\n    }\n}',
  lines: [['System.out.println("Missing semicolon")', 'No semicolon, so javac refuses to compile.'], ['Broken.java:3: error: \';\' expected', 'Line 3, and the exact problem. Fix it and compile again.']],
  output: 'Broken.java:3: error: \';\' expected\n        System.out.println("Missing semicolon")\n                                               ^\n1 error',
  practical: { text: 'This compiles fine but fails at runtime, because dividing an int by zero isn’t allowed:', code: 'public class Crash {\n    public static void main(String[] args) {\n        int total = 10;\n        int people = 0;\n        System.out.println(total / people);\n    }\n}\n// Exception in thread "main" java.lang.ArithmeticException: / by zero' },
  mistakes: ['Running <code>java Hello</code> before compiling, or after a failed compile.', 'Editing the .java file but running the old .class without recompiling.', 'Fixing only the first of several errors and not recompiling to check the rest.'],
  guided: { task: 'Save Broken.java, compile it, read the error, fix it, then compile and run again.', hints: ['Look at the line number in the message.', 'The caret ^ shows where the semicolon belongs.'] },
  independent: { task: 'Write the commands to compile and run <code>Report.java</code> stored in <code>C:\\Java</code>, starting from any folder.', solution: 'cd C:\\Java\njavac Report.java\njava Report' },
  quiz: [
    { q: 'If javac reports an error, what happens to the .class file?', o: ['It is created anyway', 'It is not created (or updated)', 'It is deleted from the disk', 'It is created empty'], a: 1, why: 'Compilation stops on errors, so no new bytecode is produced.' },
    { q: 'Dividing an int by zero is a…', o: ['Compile-time error', 'Runtime error', 'Syntax error', 'Not an error'], a: 1, why: 'The code is valid Java, so it compiles. It fails only when that line runs.' },
    { q: 'In “Hello.java:7: error”, what is 7?', o: ['Error code', 'Line number', 'Number of errors', 'Column'], a: 1, why: 'The number after the file name is the line where the compiler found the problem.' }
  ],
  drill: { prompt: 'Type the two commands that compile and run Hello.java.', answer: 'javac Hello.java\njava Hello' },
  recap: ['Compile with javac, then run with java.', 'Compile-time errors stop the .class file being made.', 'Runtime errors happen while running and show an exception.', 'Recompile after every change.'],
  mastery: ['I can compile and run from Command Prompt.', 'I can read a compiler error and find the line.', 'I can tell compile-time from runtime errors.']
},
'm1-l13': {
  objectives: ['Name the parts of a Java source file in order', 'Use comments, statements and blocks correctly', 'Follow basic naming and formatting conventions'],
  intro: '<p>A Java file is organized top to bottom:</p><ol><li><strong>package</strong> statement (optional, must be first).</li><li><strong>import</strong> statements (optional).</li><li><strong>class declaration</strong>, containing:<ul><li><strong>fields</strong> (variables that belong to the class),</li><li><strong>methods</strong>, such as main, containing <strong>statements</strong>.</li></ul></li></ol><p>A <strong>statement</strong> is one instruction ending in <code>;</code>. A <strong>block</strong> is code inside <code>{ }</code>. Java ignores extra spaces and blank lines but is <strong>case-sensitive</strong>.</p>',
  why: '<p>Putting things in the wrong place, such as an import after the class or a statement outside a method, causes confusing errors. Knowing the layout makes every later program easier to read.</p>',
  syntax: 'package com.academy;          // 1. package (optional)\n\nimport java.util.Scanner;     // 2. imports (optional)\n\npublic class Name {           // 3. class\n    // fields\n    // methods\n}',
  breakdown: [['package', 'Groups related classes into folders (Module 10).'], ['import', 'Brings in classes from other packages.'], ['//  and  /* */', 'Single-line and multi-line comments.'], ['naming', 'Classes: PascalCase. Methods and variables: camelCase. Constants: UPPER_CASE.']],
  example: 'import java.util.Scanner;\n\n/* A program showing the standard layout */\npublic class Layout {\n    static final double TAX_RATE = 0.12;   // field (constant)\n\n    public static void main(String[] args) {\n        double price = 100.0;              // statement\n        double total = price + price * TAX_RATE;\n        System.out.println("Total: " + total);\n    }\n}',
  lines: [['import java.util.Scanner;', 'Imports go before the class. (Not used here; it only shows placement.)'], ['static final double TAX_RATE = 0.12;', 'A field inside the class but outside any method. UPPER_CASE because it’s a constant.'], ['double price = 100.0;', 'A statement inside main, using camelCase.'], ['price + price * TAX_RATE', 'Multiplication happens before addition: 100 + 12.']],
  output: 'Total: 112.0',
  practical: { text: 'Even large programs, like the Student Management System in Module 25, follow this same layout in every file:', code: 'package com.academy.model;\n\npublic class Student {\n    private String name;      // field\n\n    public String getName() { // method\n        return name;\n    }\n}' },
  mistakes: ['Putting an import or package line below the class.', 'Writing a statement such as println directly in the class body, outside a method.', 'Two public classes in one file. Only one public class per file, matching the file name.', 'Mismatched braces from poor indentation.'],
  guided: { task: 'Label each part (package, import, class, field, method, statement) in the Layout example with a comment.', hints: ['There’s no package line in Layout. Add <code>// no package</code> at the top.', 'Fields sit inside the class but outside main.'] },
  independent: { task: 'Write <code>Discount</code> with a constant field <code>RATE = 0.10</code> and a main that prints the price after discount for 250.0.', solution: 'public class Discount {\n    static final double RATE = 0.10;\n\n    public static void main(String[] args) {\n        double price = 250.0;\n        double finalPrice = price - price * RATE;\n        System.out.println("Final price: " + finalPrice);\n    }\n}' },
  quiz: [
    { q: 'Which order is correct?', o: ['import, package, class', 'package, import, class', 'class, import, package', 'import, class, package'], a: 1, why: 'package must come first, then imports, then the class.' },
    { q: 'How many public classes can one .java file contain?', o: ['Unlimited', 'At most one', 'Exactly two', 'None'], a: 1, why: 'Only one public class, and the file must be named after it.' },
    { q: 'Which name follows the convention for a variable?', o: ['TotalPrice', 'total_price', 'totalPrice', 'TOTALPRICE'], a: 2, why: 'Variables use camelCase. PascalCase is for classes; UPPER_CASE is for constants.' }
  ],
  drill: { prompt: 'Type the order of parts in a Java file, separated by commas.', answer: 'package, import, class' },
  recap: ['Order: package → imports → class.', 'Fields and methods live inside the class; statements live inside methods.', 'Statements end with ; and blocks use { }.', 'PascalCase classes, camelCase variables and methods, UPPER_CASE constants.'],
  mastery: ['I can label each part of a Java file.', 'I know where statements are and aren’t allowed.', 'I follow Java naming conventions.']
},
'm1-l14': {
  objectives: ['Recognize the most common setup and first-program errors', 'Know the cause of each', 'Fix them quickly'],
  intro: '<p>Most beginner problems come from a short list. Learn the message, and the fix is instant:</p><ul><li><strong>“javac is not recognized…”</strong>: JDK bin not on PATH (lesson 7).</li><li><strong>“file not found: Hello.java”</strong>: wrong folder, or the file was saved as Hello.java.txt.</li><li><strong>“class Hello is public, should be declared in a file named Hello.java”</strong>: class and file names don’t match.</li><li><strong>“Could not find or load main class Hello”</strong>: you typed <code>java Hello.class</code>, the name is misspelled, or you’re in the wrong folder.</li><li><strong>“main method not found in class Hello”</strong>: the main header is wrong (e.g. <code>Main</code>).</li><li><strong>“UnsupportedClassVersionError”</strong>: compiled with a newer JDK, run on an older one (e.g. compiled on 21, run on 8).</li></ul>',
  why: '<p>These errors stop you before you write any real logic. Fixing them in seconds instead of an hour keeps your daily practice streak going.</p>',
  syntax: 'dir                // list files in the current folder (Windows)\nwhere java         // which java.exe is used\njava -version      // which version runs your code',
  breakdown: [['dir', 'Confirms the .java or .class file is really in this folder, with the right extension.'], ['where java', 'Shows if a different JDK is being picked up.'], ['javac -source 8 -target 8', 'Old way to make a newer JDK produce Java 8 bytecode. On JDK 9+, prefer <code>--release 8</code>.']],
  example: 'public class hello {\n    public static void main(String[] args) {\n        System.out.println("Hi");\n    }\n}\n// Saved as Hello.java',
  lines: [['public class hello', 'Lowercase h, but the file is Hello.java.'], ['javac Hello.java', 'Error: class hello is public, should be declared in a file named hello.java.'], ['Fix', 'Rename the class to <code>Hello</code> so it matches the file exactly.']],
  output: 'Hello.java:1: error: class hello is public, should be declared in a file named hello.java\npublic class hello {\n       ^\n1 error',
  practical: { text: 'A quick checklist to run whenever something won’t start:', code: '// 1. javac -version   works?        → else fix PATH\n// 2. dir               file there?   → else cd to the right folder\n// 3. class name == file name, same capitals?\n// 4. main written exactly right?\n// 5. java ClassName    (no .class)' },
  mistakes: ['Notepad saving as Hello.java.txt. Turn on “File name extensions” in File Explorer to see it.', 'Compiling with JDK 21 and running on a JDK 8 lab PC without <code>--release 8</code>.', 'Guessing instead of reading the error message carefully.'],
  guided: { task: 'Create each error on purpose (wrong file name, Main with capital M, java Hello.class), read the message, then fix it.', hints: ['Do them one at a time.', 'Write the message and the fix in your Notes so you remember them.'] },
  independent: { task: 'You see “Could not find or load main class Report”. Write three things you’d check.', solution: '// 1. Did I type java Report (not java Report.class)?\n// 2. Am I in the folder that has Report.class? (dir)\n// 3. Did javac Report.java succeed and is the name spelled with the same capitals?' },
  quiz: [
    { q: '“Could not find or load main class Hello” is most likely caused by…', o: ['A missing semicolon', 'Typing java Hello.class or being in the wrong folder', 'Low memory', 'A missing import'], a: 1, why: 'The JVM can’t locate the class. Syntax errors like semicolons are caught earlier by javac.' },
    { q: 'UnsupportedClassVersionError means…', o: ['Your code has a logic bug', 'The class was compiled by a newer JDK than the one running it', 'The file name is wrong', 'PATH is empty'], a: 1, why: 'Bytecode from a newer JDK won’t run on an older JVM. Compile for 8 or run on a newer JDK.' },
    { q: 'Notepad saved your file as Hello.java.txt. What error do you get from javac Hello.java?', o: ['file not found: Hello.java', 'main method not found', '; expected', 'No error'], a: 0, why: 'The real file name is different, so javac can’t find Hello.java.' }
  ],
  drill: { prompt: 'Type the javac option (JDK 9+) that compiles code to run on Java 8, for a file Hello.java.', answer: 'javac --release 8 Hello.java' },
  recap: ['Not recognized → PATH.', 'File not found → folder or hidden .txt extension.', 'Public class name must match the file name.', 'Could not find main class → use java ClassName in the right folder.', 'UnsupportedClassVersionError → JDK version mismatch.'],
  mastery: ['I can name the cause of each common setup error.', 'I can fix them without searching online.', 'I have a checklist for programs that won’t start.']
}
});
