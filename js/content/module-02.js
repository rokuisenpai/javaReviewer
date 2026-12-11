/* Module 2: Data Types and Variables — lesson content (Java SE 8). */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
'm2-l1': {
  objectives: ['Explain what a variable is', 'Describe the three parts of a variable: type, name, value', 'See why variables make programs flexible'],
  intro: '<p>A <strong>variable</strong> is a named storage box in memory that holds a value your program can use and change. Every Java variable has three parts:</p><ul><li><strong>Type</strong>: what kind of value it can hold (whole number, decimal, text…).</li><li><strong>Name</strong>: how you refer to it.</li><li><strong>Value</strong>: what’s inside right now.</li></ul><p>Java is <strong>statically typed</strong>: once you choose a variable’s type, it can only ever hold that kind of value.</p>',
  why: '<p>Without variables, every number would be typed directly into the code. With them, you can store prices, scores and names, reuse them, and change them in one place.</p>',
  syntax: 'type name = value;',
  breakdown: [['type', 'e.g. <code>int</code> for whole numbers, <code>double</code> for decimals, <code>String</code> for text.'], ['name', 'Your chosen label, e.g. <code>price</code>.'], ['=', 'The assignment operator: “store this value”. It doesn’t mean “equals” as in math.'], ['value', 'What gets stored.']],
  example: 'public class Box {\n    public static void main(String[] args) {\n        int quantity = 3;\n        double price = 12.50;\n        String item = "Notebook";\n        System.out.println(item + " x" + quantity);\n        System.out.println("Total: " + (quantity * price));\n    }\n}',
  lines: [['int quantity = 3;', 'A box named quantity holding the whole number 3.'], ['double price = 12.50;', 'A box for a decimal number.'], ['String item = "Notebook";', 'A box for text.'], ['(quantity * price)', 'The parentheses make Java multiply first, then join the result to the text.']],
  output: 'Notebook x3\nTotal: 37.5',
  practical: { text: 'Change one variable and the whole result updates. That’s the power of variables:', code: 'int students = 40;\nint pencilsEach = 2;\nSystem.out.println("Pencils needed: " + (students * pencilsEach));\n// change students to 45 and the answer updates automatically' },
  mistakes: ['Reading <code>=</code> as “equals”. Say “gets”: quantity <em>gets</em> 3.', 'Forgetting parentheses: <code>"Total: " + quantity * price</code> works, but <code>"Total: " + quantity + price</code> joins text instead of adding.', 'Storing text in a number variable: <code>int age = "20";</code> is an error.'],
  guided: { task: 'Create variables for a product name, its price and a quantity, then print the total.', hints: ['Use String, double and int.', 'Wrap the multiplication in parentheses when joining with text.'] },
  independent: { task: 'Write <code>Allowance</code> that stores a daily allowance (150.0) and number of school days (5), then prints the weekly total.', solution: 'public class Allowance {\n    public static void main(String[] args) {\n        double daily = 150.0;\n        int days = 5;\n        System.out.println("Weekly allowance: " + (daily * days));\n    }\n}' },
  quiz: [
    { q: 'What are the three parts of a variable?', o: ['Class, method, value', 'Type, name, value', 'Name, size, color', 'Package, import, type'], a: 1, why: 'Every variable has a type, a name and a value.' },
    { q: 'In Java, = means…', o: ['Compare two values', 'Store the right side into the left', 'Add two numbers', 'Print a value'], a: 1, why: '= assigns. Comparing uses ==, which comes in Module 3.' },
    { q: 'What does “statically typed” mean?', o: ['Variables never change value', 'A variable’s type is fixed once declared', 'Variables must be static', 'Types are optional'], a: 1, why: 'The value can change, but the type can’t. An int variable stays an int.' }
  ],
  drill: { prompt: 'Type the general form of a variable declaration with a value.', answer: 'type name = value;' },
  recap: ['A variable is a named storage box.', 'It has a type, a name and a value.', '= assigns; it doesn’t compare.', 'Java variables keep their type forever.'],
  mastery: ['I can explain a variable in my own words.', 'I can name a variable’s three parts.', 'I know what = does in Java.']
},
'm2-l2': {
  objectives: ['Declare variables of different types', 'Declare several variables in one line', 'Know where a variable can be used after declaring it'],
  intro: '<p><strong>Declaring</strong> a variable tells Java its type and name, so memory is reserved for it. You can declare without giving a value yet.</p><p>You must declare a variable <strong>before</strong> you use it, and you can’t declare the same name twice in the same block.</p>',
  why: '<p>Declarations make your intent clear and let the compiler catch mistakes, such as using a misspelled variable name, before your program runs.</p>',
  syntax: 'type name;\ntype name1, name2, name3;',
  breakdown: [['int score;', 'Declares one int called score, with no value yet.'], ['int a, b, c;', 'Declares three ints of the same type at once, separated by commas.'], [';', 'A declaration is a statement, so it ends with a semicolon.']],
  example: 'public class Declare {\n    public static void main(String[] args) {\n        int age;\n        double height, weight;\n        String name;\n\n        age = 20;\n        height = 1.70;\n        weight = 60.5;\n        name = "Rokui";\n        System.out.println(name + ", " + age + ", " + height + "m, " + weight + "kg");\n    }\n}',
  lines: [['int age;', 'Declared, but empty until a value is assigned.'], ['double height, weight;', 'Two doubles in one statement.'], ['age = 20;', 'Assigns a value later. No type is written this time; the variable already exists.']],
  output: 'Rokui, 20, 1.7m, 60.5kg',
  practical: { text: 'Declaring first is useful when the value depends on a decision you make later:', code: 'double discount;\nint items = 12;\nif (items >= 10) {\n    discount = 0.10;\n} else {\n    discount = 0.0;\n}\nSystem.out.println("Discount: " + discount);' },
  mistakes: ['Re-declaring: <code>int age = 20;</code> then <code>int age = 21;</code> in the same block causes “variable age is already defined”.', 'Using a variable before declaring it: “cannot find symbol”.', 'Mixing types in one line: <code>int a, double b;</code> is invalid.'],
  guided: { task: 'Declare variables for a student’s first name, last name and grade level, then assign values and print them.', hints: ['<code>String firstName, lastName;</code> is allowed in one line.', 'Grade level is a whole number: int.'] },
  independent: { task: 'Declare three int variables x, y, z in one line, assign 5, 10, 15 separately, and print their sum.', solution: 'public class ThreeInts {\n    public static void main(String[] args) {\n        int x, y, z;\n        x = 5;\n        y = 10;\n        z = 15;\n        System.out.println("Sum: " + (x + y + z));\n    }\n}' },
  quiz: [
    { q: 'Which is a valid declaration?', o: ['int 2count;', 'int count, total;', 'int count, double total;', 'count int;'], a: 1, why: 'Several variables of the same type can share one line. Names can’t start with a digit, and types can’t be mixed in one declaration.' },
    { q: 'What happens with int a = 1; int a = 2; in the same block?', o: ['a becomes 2', 'Compile error: already defined', 'Runtime error', 'Both exist'], a: 1, why: 'A name can only be declared once per scope. To change it, write <code>a = 2;</code> without the type.' },
    { q: 'To change an existing variable’s value you write…', o: ['int score = 90;', 'score = 90;', 'new score = 90;', 'score == 90;'], a: 1, why: 'Assignment without the type updates the existing variable. == is a comparison.' }
  ],
  drill: { prompt: 'Declare two double variables named price and tax in a single statement.', answer: 'double price, tax;' },
  recap: ['Declaration = type + name.', 'Same-type variables can share one line.', 'Declare before use, and only once per block.', 'Later changes use the name only, without the type.'],
  mastery: ['I can declare variables of different types.', 'I know the “already defined” and “cannot find symbol” errors.', 'I know how to update an existing variable.']
},
'm2-l3': {
  objectives: ['Initialize variables when declaring or afterward', 'Explain why local variables must be initialized', 'Reassign values'],
  intro: '<p><strong>Initializing</strong> means giving a variable its first value. You can do it in the same line as the declaration (most common) or later.</p><p><strong>Local variables</strong> (declared inside a method) get <strong>no default value</strong>. Java refuses to compile if you read one before assigning it. (Fields declared in a class do get defaults like 0, which you’ll see in lesson 21.)</p>',
  why: '<p>Uninitialized values cause wrong results in many languages. Java stops you at compile time instead, which saves debugging later.</p>',
  syntax: 'int count = 0;          // declare + initialize\nint total;              // declare only\ntotal = 100;            // initialize later\ntotal = 150;            // reassign',
  breakdown: [['int count = 0;', 'Declaration and initialization in one statement.'], ['total = 100;', 'First assignment = initialization.'], ['total = 150;', 'Any later assignment replaces the old value.']],
  example: 'public class Init {\n    public static void main(String[] args) {\n        int score = 75;\n        System.out.println("Start: " + score);\n        score = score + 10;\n        System.out.println("After bonus: " + score);\n        int lives;\n        lives = 3;\n        System.out.println("Lives: " + lives);\n    }\n}',
  lines: [['int score = 75;', 'Declared and initialized together.'], ['score = score + 10;', 'Java reads the right side first (75 + 10), then stores 85 in score.'], ['lives = 3;', 'Initialized after declaring. It must happen before printing.']],
  output: 'Start: 75\nAfter bonus: 85\nLives: 3',
  practical: { text: 'Running totals start at 0 and grow, a pattern you’ll use constantly with loops:', code: 'double sales = 0.0;\nsales = sales + 25.00;\nsales = sales + 40.50;\nSystem.out.println("Today’s sales: " + sales);   // 65.5' },
  mistakes: ['<code>int x; System.out.println(x);</code> gives “variable x might not have been initialized”.', 'Expecting local variables to start at 0 automatically.', 'Thinking <code>score = score + 10;</code> is impossible math. It means “new score = old score + 10”.'],
  guided: { task: 'Start a variable <code>coins</code> at 50, add 20, subtract 5, and print after each change.', hints: ['Use <code>coins = coins + 20;</code>', 'Print after every line to watch it change.'] },
  independent: { task: 'Write <code>Stock</code>: start with 100 notebooks, sell 35, restock 20, and print the final stock.', solution: 'public class Stock {\n    public static void main(String[] args) {\n        int notebooks = 100;\n        notebooks = notebooks - 35;\n        notebooks = notebooks + 20;\n        System.out.println("Stock: " + notebooks);\n    }\n}' },
  quiz: [
    { q: 'What does this print? int a = 5; a = a * 2; System.out.println(a);', o: ['5', '10', 'a * 2', 'Error'], a: 1, why: 'The right side is calculated with the old value (5 * 2), then stored.' },
    { q: 'int n; System.out.println(n); inside main gives…', o: ['0', 'null', 'Compile error', 'A random number'], a: 2, why: 'Local variables have no default. The compiler reports it might not have been initialized.' },
    { q: 'Which statement initializes and declares at once?', o: ['int x;', 'x = 4;', 'int x = 4;', 'x == 4;'], a: 2, why: 'Type, name and value together do both jobs.' }
  ],
  drill: { prompt: 'Declare an int named total and initialize it to 0 in one statement.', answer: 'int total = 0;' },
  recap: ['Initialize = give the first value.', 'Local variables must be assigned before use.', 'Reassignment replaces the old value.', 'x = x + n uses the old value to make the new one.'],
  mastery: ['I can initialize variables two ways.', 'I can explain “might not have been initialized”.', 'I can trace a variable through several reassignments.']
},
'm2-l4': {
  objectives: ['Apply the rules for legal Java identifiers', 'Follow naming conventions', 'Avoid reserved keywords'],
  intro: '<p>Variable names (called <strong>identifiers</strong>) must follow strict rules, or the code won’t compile:</p><ul><li>Can contain letters, digits, <code>_</code> and <code>$</code>.</li><li>Cannot <strong>start</strong> with a digit.</li><li>No spaces or symbols like <code>-</code>, <code>@</code>, <code>#</code>.</li><li>Cannot be a <strong>keyword</strong> such as <code>int</code>, <code>class</code> or <code>public</code>.</li><li><strong>Case-sensitive</strong>: <code>total</code> and <code>Total</code> are different variables.</li></ul><p>Conventions (not enforced, but expected): use <strong>camelCase</strong> and meaningful names, like <code>studentCount</code> instead of <code>sc</code>.</p>',
  why: '<p>Exams often include “which identifier is valid?” questions. Good names also make code readable months later, by you or a teammate.</p>',
  syntax: 'int studentCount;     // valid, camelCase\ndouble _rate;          // valid but unusual\nString $label;         // valid but avoid\n// int 2ndPlace;       // INVALID: starts with a digit\n// int class;          // INVALID: keyword',
  breakdown: [['camelCase', 'First word lowercase, later words capitalized: <code>totalPrice</code>.'], ['_ and $', 'Allowed, but by convention avoided in normal variable names.'], ['keywords', 'Reserved words with a fixed meaning in Java, e.g. int, if, class, static, new, true, false, null.']],
  example: 'public class Names {\n    public static void main(String[] args) {\n        int itemCount = 4;\n        int ItemCount = 9;\n        double unitPrice = 15.75;\n        System.out.println(itemCount);\n        System.out.println(ItemCount);\n        System.out.println(itemCount * unitPrice);\n    }\n}',
  lines: [['int itemCount = 4;', 'A good camelCase name.'], ['int ItemCount = 9;', 'Legal, but a different variable because of the capital I. Confusing, so avoid it.'], ['itemCount * unitPrice', 'Meaningful names make the calculation self-explaining.']],
  output: '4\n9\n63.0',
  practical: { text: 'Compare readability. Both compile, but only one is clear:', code: '// unclear\ndouble a = 250, b = 0.12, c = a + a * b;\n\n// clear\ndouble basePrice = 250, taxRate = 0.12;\ndouble finalPrice = basePrice + basePrice * taxRate;' },
  mistakes: ['Using a hyphen: <code>total-price</code> is read as total minus price.', 'Starting with a digit: <code>1stName</code>.', 'Using keywords: <code>int new = 5;</code>', 'Single-letter names everywhere, except simple loop counters like i.'],
  guided: { task: 'Rename these to valid camelCase: <code>first name</code>, <code>2ndGrade</code>, <code>total-amount</code>, <code>class</code>.', hints: ['Remove spaces and hyphens, capitalize the next word.', 'Move or spell out leading digits: secondGrade.', 'Keywords need a different word: className or section.'] },
  independent: { task: 'Write <code>GoodNames</code> with clear variable names for a customer’s name, number of stickers bought and price per sticker, then print the total.', solution: 'public class GoodNames {\n    public static void main(String[] args) {\n        String customerName = "Ana";\n        int stickerCount = 20;\n        double pricePerSticker = 5.0;\n        System.out.println(customerName + " pays " + (stickerCount * pricePerSticker));\n    }\n}' },
  quiz: [
    { q: 'Which identifier is valid?', o: ['2total', 'total-sum', 'totalSum', 'total sum'], a: 2, why: 'totalSum follows every rule. The others start with a digit, contain a hyphen, or contain a space.' },
    { q: 'Which is a Java keyword and can’t be a variable name?', o: ['value', 'static', 'number', 'main'], a: 1, why: 'static is reserved. main is a method name, not a keyword, so it’s technically allowed (but confusing).' },
    { q: 'Are count and Count the same variable?', o: ['Yes', 'No, Java is case-sensitive', 'Only for int', 'Only inside main'], a: 1, why: 'Different capitals make different identifiers.' }
  ],
  drill: { prompt: 'Write a valid camelCase declaration for an int holding the number of enrolled students, set to 35.', answer: 'int enrolledStudents = 35;' },
  recap: ['Letters, digits, _ and $ only; no leading digit.', 'No spaces, hyphens or keywords.', 'Case-sensitive.', 'Use meaningful camelCase names.'],
  mastery: ['I can spot invalid identifiers instantly.', 'I know at least ten Java keywords.', 'My variable names describe what they hold.']
}
});

/* Module 2, lessons 5–9 */
Object.assign(window.LESSON_CONTENT, {
'm2-l5': {
  objectives: ['List all eight primitive types', 'Group them by kind of value', 'Choose a sensible type for a value'],
  intro: '<p><strong>Primitive types</strong> are Java’s eight built-in basic types. They hold simple values directly, not objects.</p><ul><li>Whole numbers: <code>byte</code> (1 byte), <code>short</code> (2), <code>int</code> (4), <code>long</code> (8).</li><li>Decimals: <code>float</code> (4), <code>double</code> (8).</li><li>Single character: <code>char</code> (2).</li><li>True/false: <code>boolean</code>.</li></ul><p>Primitive names are all lowercase. <code>String</code> is <strong>not</strong> a primitive; it’s a class.</p>',
  why: '<p>Picking the right type prevents overflow (numbers too big), wasted memory, and precision problems. Exams frequently test sizes and defaults.</p>',
  syntax: 'byte b = 10;\nshort s = 1000;\nint i = 100000;\nlong l = 10000000000L;\nfloat f = 3.14f;\ndouble d = 3.14159;\nchar c = \'A\';\nboolean ok = true;',
  breakdown: [['L', 'Suffix that marks a long literal.'], ['f', 'Suffix that marks a float literal. Without it, decimals are double.'], ['\'A\'', 'A char uses single quotes and holds exactly one character.'], ['true / false', 'The only two boolean values.']],
  example: 'public class Primitives {\n    public static void main(String[] args) {\n        int students = 40;\n        double average = 87.5;\n        char section = \'B\';\n        boolean passed = true;\n        System.out.println("Students: " + students);\n        System.out.println("Average: " + average);\n        System.out.println("Section: " + section);\n        System.out.println("Passed: " + passed);\n    }\n}',
  lines: [['int students = 40;', 'A count of people: whole number, int.'], ['double average = 87.5;', 'Grades can have decimals: double.'], ['char section = \'B\';', 'One letter, in single quotes.'], ['boolean passed = true;', 'A yes/no fact.']],
  output: 'Students: 40\nAverage: 87.5\nSection: B\nPassed: true',
  practical: { text: 'Typical choices in a store program:', code: 'int stock = 250;              // item count\ndouble price = 19.75;         // money (decimal)\nlong barcode = 4801234567890L; // too big for int\nboolean onSale = false;        // yes/no\nchar sizeCode = \'M\';           // one letter' },
  mistakes: ['Thinking String is a primitive.', 'Writing <code>Int</code> or <code>Boolean</code> with a capital when you mean the primitive.', 'Using double quotes for a char: <code>char c = "A";</code> is an error.'],
  guided: { task: 'Choose a primitive type for: age, temperature, grade letter, is enrolled, world population.', hints: ['Population is over 2 billion. Is int big enough?', 'Temperature can have decimals.'] },
  independent: { task: 'Write <code>Sticker</code> with variables for sticker count (int), price (double), size letter (char) and laminated (boolean), then print them.', solution: 'public class Sticker {\n    public static void main(String[] args) {\n        int count = 50;\n        double price = 3.50;\n        char size = \'S\';\n        boolean laminated = true;\n        System.out.println(count + " " + price + " " + size + " " + laminated);\n    }\n}' },
  quiz: [
    { q: 'How many primitive types does Java have?', o: ['4', '6', '8', '10'], a: 2, why: 'byte, short, int, long, float, double, char, boolean.' },
    { q: 'Which is NOT a primitive?', o: ['char', 'boolean', 'String', 'long'], a: 2, why: 'String is a class (a reference type), covered in lesson 14.' },
    { q: 'A decimal literal like 9.5 is treated as…', o: ['float', 'double', 'int', 'long'], a: 1, why: 'Decimal literals default to double. Add f to make a float.' }
  ],
  drill: { prompt: 'Type the eight primitive types in order of the list, separated by commas.', answer: 'byte, short, int, long, float, double, char, boolean' },
  recap: ['8 primitives: 4 integer, 2 decimal, char, boolean.', 'All lowercase; String is not one of them.', 'long needs L, float needs f.', 'char uses single quotes.'],
  mastery: ['I can list all eight primitives from memory.', 'I can choose the right type for a value.', 'I know the L and f suffixes.']
},
'm2-l6': {
  objectives: ['Know the size and range of byte', 'Use byte correctly', 'Understand overflow'],
  intro: '<p><code>byte</code> is the smallest integer type: <strong>8 bits</strong>, range <strong>-128 to 127</strong>. Default value (for fields): <code>0</code>.</p><p>It’s mostly used to save memory in large arrays and when working with raw data such as files and network streams.</p>',
  why: '<p>byte is where you first meet two important ideas: every number type has limits, and going past them causes <strong>overflow</strong>.</p>',
  syntax: 'byte name = value;   // value must be -128 to 127',
  breakdown: [['8 bits', '2⁸ = 256 possible values, split between negatives, zero and positives.'], ['-128 to 127', 'There’s one more negative value because zero takes a spot on the positive side.'], ['Byte.MIN_VALUE / Byte.MAX_VALUE', 'Constants holding the limits.']],
  example: 'public class ByteDemo {\n    public static void main(String[] args) {\n        byte level = 100;\n        System.out.println("Level: " + level);\n        System.out.println("Max: " + Byte.MAX_VALUE);\n        byte b = 127;\n        b++;\n        System.out.println("After 127 + 1: " + b);\n    }\n}',
  lines: [['byte level = 100;', 'Fits within the range.'], ['Byte.MAX_VALUE', 'Prints 127.'], ['b++;', 'Adds 1 to 127. It doesn’t fit, so it wraps around to -128. That’s overflow.']],
  output: 'Level: 100\nMax: 127\nAfter 127 + 1: -128',
  practical: { text: 'Reading a file gives you raw bytes:', code: 'byte[] data = {72, 105};\nSystem.out.println(new String(data));   // Hi' },
  mistakes: ['<code>byte b = 200;</code> causes “possible lossy conversion from int to byte”.', 'Expecting an error on overflow. Java silently wraps around.', 'Using byte for normal counting. Use int unless memory really matters.'],
  guided: { task: 'Print Byte.MIN_VALUE and Byte.MAX_VALUE, then try <code>byte x = 128;</code> and read the error.', hints: ['MIN_VALUE and MAX_VALUE are constants on the Byte class.', 'Remove the 128 line after you see the error.'] },
  independent: { task: 'Start a byte at -128, subtract 1 using <code>b--;</code>, and print the result. Predict it first.', solution: 'public class Under {\n    public static void main(String[] args) {\n        byte b = -128;\n        b--;\n        System.out.println(b);   // 127\n    }\n}' },
  quiz: [
    { q: 'What is the range of byte?', o: ['0 to 255', '-128 to 127', '-127 to 128', '-32768 to 32767'], a: 1, why: '8 bits signed. 0 to 255 is unsigned, which Java’s byte isn’t.' },
    { q: 'byte b = 127; b++; b is now…', o: ['128', '-128', '0', 'Error'], a: 1, why: 'Overflow wraps from the maximum to the minimum.' },
    { q: 'byte b = 150; gives…', o: ['150', '-106', 'Compile error', 'Runtime error'], a: 2, why: '150 is outside the range, so the compiler refuses the assignment.' }
  ],
  drill: { prompt: 'Type the range of byte in the form MIN to MAX.', answer: '-128 to 127' },
  recap: ['byte = 8 bits, -128 to 127.', 'Out-of-range literals are compile errors.', 'Arithmetic past the limit wraps around (overflow).'],
  mastery: ['I know byte’s size and range.', 'I can predict overflow results.', 'I know when byte is worth using.']
},
'm2-l7': {
  objectives: ['Know the size and range of short', 'Compare short with byte and int', 'Avoid lossy conversion errors'],
  intro: '<p><code>short</code> is a <strong>16-bit</strong> integer: range <strong>-32,768 to 32,767</strong>. Default value: <code>0</code>. Like byte, it’s mainly for saving memory in large collections of numbers.</p>',
  why: '<p>short shows a rule that surprises beginners: arithmetic on byte and short values produces an <strong>int</strong>, so storing the result back needs care.</p>',
  syntax: 'short name = value;   // value must be -32768 to 32767',
  breakdown: [['16 bits', '2¹⁶ = 65,536 possible values.'], ['Short.MAX_VALUE', '32767.'], ['a + b', 'Even if a and b are short, the result is an int.']],
  example: 'public class ShortDemo {\n    public static void main(String[] args) {\n        short a = 1000;\n        short b = 2000;\n        int sum = a + b;\n        System.out.println("Sum: " + sum);\n        System.out.println("Max: " + Short.MAX_VALUE);\n    }\n}',
  lines: [['short a = 1000;', 'Fits easily.'], ['int sum = a + b;', 'a + b becomes an int, so we store it in an int.'], ['// short s = a + b;', 'This would fail: possible lossy conversion from int to short.']],
  output: 'Sum: 3000\nMax: 32767',
  practical: { text: 'Storing yearly values compactly, e.g. years in a large dataset:', code: 'short year = 2026;\nshort[] years = {2024, 2025, 2026};\nSystem.out.println(years.length + " years, latest " + year);' },
  mistakes: ['<code>short s = a + b;</code> with short a and b: compile error, because the result is int.', 'Thinking short is “safer” than int. It just holds less.', 'Assigning 40000 to a short.'],
  guided: { task: 'Declare two shorts, add them, and store the result first in an int (works), then in a short (read the error).', hints: ['The error mentions lossy conversion.', 'Lesson 18 shows how to cast if you really need a short.'] },
  independent: { task: 'Write <code>Seats</code> storing a stadium capacity of 25000 in a short and printing it with Short.MAX_VALUE.', solution: 'public class Seats {\n    public static void main(String[] args) {\n        short capacity = 25000;\n        System.out.println("Capacity: " + capacity);\n        System.out.println("Short max: " + Short.MAX_VALUE);\n    }\n}' },
  quiz: [
    { q: 'How many bits is a short?', o: ['8', '16', '32', '64'], a: 1, why: 'byte 8, short 16, int 32, long 64.' },
    { q: 'short x = 5, y = 6; What type is x + y?', o: ['short', 'byte', 'int', 'long'], a: 2, why: 'byte and short are promoted to int in arithmetic.' },
    { q: 'Which value fits in a short?', o: ['40000', '-32768', '32768', '100000'], a: 1, why: '-32768 is exactly the minimum. 32768 is one past the maximum.' }
  ],
  drill: { prompt: 'Type the range of short in the form MIN to MAX.', answer: '-32768 to 32767' },
  recap: ['short = 16 bits, -32768 to 32767.', 'Arithmetic on short gives int.', 'Use short only when saving memory matters.'],
  mastery: ['I know short’s range.', 'I understand why short + short is int.', 'I can fix lossy conversion errors by choosing int.']
},
'm2-l8': {
  objectives: ['Use int as the default whole-number type', 'Know int’s range', 'Understand integer division'],
  intro: '<p><code>int</code> is a <strong>32-bit</strong> integer: range about <strong>-2.1 billion to 2.1 billion</strong> (−2,147,483,648 to 2,147,483,647). Default value: <code>0</code>.</p><p>Whole-number literals like <code>42</code> are int by default. It’s the type you’ll use most for counts, indexes, scores and loop counters.</p>',
  why: '<p>int arithmetic has one big trap: <strong>integer division throws away the decimal part</strong>. 7 / 2 is 3, not 3.5.</p>',
  syntax: 'int name = value;\nint underscores = 1_000_000;   // Java 7+: underscores for readability',
  breakdown: [['32 bits', 'About 4.29 billion possible values.'], ['Integer.MAX_VALUE', '2147483647.'], ['/', 'Between two ints, the result is an int (the decimal part is cut off).'], ['%', 'Remainder: 7 % 2 is 1.']],
  example: 'public class IntDemo {\n    public static void main(String[] args) {\n        int pencils = 7;\n        int students = 2;\n        System.out.println("Each gets: " + (pencils / students));\n        System.out.println("Left over: " + (pencils % students));\n        System.out.println("Exact: " + (pencils / 2.0));\n    }\n}',
  lines: [['pencils / students', '7 / 2 with ints gives 3; the .5 is dropped, not rounded.'], ['pencils % students', 'The remainder, 1.'], ['pencils / 2.0', 'One side is a double, so the result is 3.5.']],
  output: 'Each gets: 3\nLeft over: 1\nExact: 3.5',
  practical: { text: 'Splitting items into packs:', code: 'int stickers = 53;\nint perPack = 10;\nSystem.out.println("Full packs: " + stickers / perPack);   // 5\nSystem.out.println("Loose: " + stickers % perPack);        // 3' },
  mistakes: ['Computing an average with ints: <code>(85 + 90) / 2</code> gives 87, not 87.5.', 'Assuming 7 / 2 rounds to 4. It truncates to 3.', 'Overflow past Integer.MAX_VALUE wraps to a negative number.'],
  guided: { task: 'Calculate the average of 85, 90 and 92 using ints, then fix it to show decimals.', hints: ['Divide by 3.0 instead of 3.', 'Or store the sum in a double first.'] },
  independent: { task: 'Write <code>Minutes</code> converting 135 minutes into hours and remaining minutes.', solution: 'public class Minutes {\n    public static void main(String[] args) {\n        int total = 135;\n        System.out.println(total / 60 + " hours " + total % 60 + " minutes");\n    }\n}' },
  quiz: [
    { q: 'What is 9 / 4 in Java (both int)?', o: ['2.25', '2', '3', '2.0'], a: 1, why: 'Integer division drops the decimal part. It truncates, so it isn’t 3.' },
    { q: 'What is 17 % 5?', o: ['3', '2', '3.4', '12'], a: 1, why: '17 = 3 × 5 + 2, so the remainder is 2.' },
    { q: 'Integer.MAX_VALUE + 1 gives…', o: ['2147483648', 'An exception', 'Integer.MIN_VALUE', '0'], a: 2, why: 'int overflow wraps silently to the minimum value.' }
  ],
  drill: { prompt: 'Type an expression that gives the remainder when 25 is divided by 4.', answer: '25 % 4' },
  recap: ['int = 32 bits, about ±2.1 billion.', 'Whole literals are int by default.', 'int / int truncates; use 2.0 for decimals.', '% gives the remainder.'],
  mastery: ['I use int for normal whole numbers.', 'I can predict integer division results.', 'I can use % for leftovers.']
},
'm2-l9': {
  objectives: ['Use long for very large whole numbers', 'Write long literals with L', 'Avoid int overflow in calculations'],
  intro: '<p><code>long</code> is a <strong>64-bit</strong> integer: range about <strong>±9.2 quintillion</strong> (9,223,372,036,854,775,807). Default value: <code>0L</code>.</p><p>Literals bigger than int’s range need the <code>L</code> suffix. Use uppercase L; lowercase l looks like the digit 1.</p>',
  why: '<p>Phone numbers, barcodes, bank account totals in centavos and timestamps in milliseconds all exceed int. Using int for them causes silent overflow.</p>',
  syntax: 'long name = valueL;\nlong now = System.currentTimeMillis();',
  breakdown: [['L', 'Required when the literal is bigger than int’s range; good habit always.'], ['Long.MAX_VALUE', '9223372036854775807.'], ['System.currentTimeMillis()', 'Milliseconds since Jan 1, 1970. Returns a long.']],
  example: 'public class LongDemo {\n    public static void main(String[] args) {\n        long population = 8_100_000_000L;\n        System.out.println("World: " + population);\n        int days = 365;\n        long msPerYear = days * 24L * 60 * 60 * 1000;\n        System.out.println("ms per year: " + msPerYear);\n    }\n}',
  lines: [['8_100_000_000L', 'Over 2.1 billion, so L is required. Underscores are just for readability.'], ['days * 24L * ...', 'Making 24 a long forces the whole calculation into long, so it doesn’t overflow.']],
  output: 'World: 8100000000\nms per year: 31536000000',
  practical: { text: 'Timing how long code takes:', code: 'long start = System.currentTimeMillis();\n// ... some work ...\nlong end = System.currentTimeMillis();\nSystem.out.println("Took " + (end - start) + " ms");' },
  mistakes: ['<code>long big = 3000000000;</code> without L: “integer number too large”.', '<code>long x = 365 * 24 * 60 * 60 * 1000;</code> overflows because every part is int. Add L to one number.', 'Using lowercase l, which is easy to misread as 1.'],
  guided: { task: 'Compute seconds in 100 years as a long and print it.', hints: ['365 * 24 * 60 * 60 * 100', 'Put an L on the first number so the math happens in long.'] },
  independent: { task: 'Write <code>Savings</code> storing 5,000,000,000 centavos in a long and printing it in pesos (divide by 100).', solution: 'public class Savings {\n    public static void main(String[] args) {\n        long centavos = 5_000_000_000L;\n        System.out.println("Pesos: " + centavos / 100);\n    }\n}' },
  quiz: [
    { q: 'Why does long x = 3000000000; fail?', o: ['long can’t hold it', 'The literal is an int and too big; it needs L', 'Underscores are missing', 'It needs a cast to short'], a: 1, why: 'Without L, Java reads the number as int first, and it’s out of int’s range.' },
    { q: 'How many bits is a long?', o: ['16', '32', '64', '128'], a: 2, why: 'long is 64-bit, double the size of int.' },
    { q: 'Which avoids overflow?', o: ['long t = 1000 * 60 * 60 * 24 * 365;', 'long t = 1000L * 60 * 60 * 24 * 365;', 'int t = 1000L * 60;', 'long t = (1000 * 60 * 60 * 24 * 365)L;'], a: 1, why: 'Starting with a long makes every step long. The first option overflows before storing.' }
  ],
  drill: { prompt: 'Declare a long named barcode with the value 4801234567890.', answer: 'long barcode = 4801234567890L;' },
  recap: ['long = 64 bits, about ±9.2 quintillion.', 'Large literals need L (use uppercase).', 'Put L on one operand to keep a calculation in long.'],
  mastery: ['I know when int isn’t big enough.', 'I can write long literals correctly.', 'I can prevent overflow in multiplication.']
}
});

/* Module 2, lessons 10–14 */
Object.assign(window.LESSON_CONTENT, {
'm2-l10': {
  objectives: ['Use float with the f suffix', 'Know float’s precision limit', 'Decide between float and double'],
  intro: '<p><code>float</code> is a <strong>32-bit</strong> decimal type with about <strong>6–7 significant digits</strong> of precision. Default value: <code>0.0f</code>.</p><p>Because decimal literals are double by default, a float literal needs an <code>f</code> (or <code>F</code>) suffix.</p>',
  why: '<p>float uses half the memory of double, which matters in graphics and games with millions of values. For everyday programs, and for money, double (or BigDecimal) is the safer choice.</p>',
  syntax: 'float name = 3.75f;',
  breakdown: [['f', 'Required: without it, 3.75 is a double and won’t fit into a float.'], ['6–7 digits', 'Digits beyond that become inaccurate.'], ['Float.MAX_VALUE', 'About 3.4 × 10³⁸. Very large range, limited precision.']],
  example: 'public class FloatDemo {\n    public static void main(String[] args) {\n        float temp = 36.6f;\n        float third = 1.0f / 3;\n        double thirdD = 1.0 / 3;\n        System.out.println("Temp: " + temp);\n        System.out.println("float:  " + third);\n        System.out.println("double: " + thirdD);\n    }\n}',
  lines: [['float temp = 36.6f;', 'The f makes 36.6 a float literal.'], ['1.0f / 3', 'Float division keeps about 7 significant digits.'], ['1.0 / 3', 'Double division keeps about 16, so it shows many more 3s.']],
  output: 'Temp: 36.6\nfloat:  0.33333334\ndouble: 0.3333333333333333',
  practical: { text: 'Game coordinates are often stored as float to save memory:', code: 'float playerX = 120.5f;\nfloat playerY = 88.25f;\nfloat speed = 2.5f;\nplayerX = playerX + speed;\nSystem.out.println("X: " + playerX);   // 123.0' },
  mistakes: ['<code>float f = 3.75;</code> gives “possible lossy conversion from double to float”.', 'Using float for money. Rounding errors add up.', 'Expecting float to show more than about 7 accurate digits.'],
  guided: { task: 'Divide 10 by 3 as float and as double, and compare the outputs.', hints: ['Use 10.0f / 3 and 10.0 / 3.', 'Count the digits in each result.'] },
  independent: { task: 'Write <code>Speed</code> with a float distance 12.5 km and float time 0.5 hours, printing the speed.', solution: 'public class Speed {\n    public static void main(String[] args) {\n        float distance = 12.5f;\n        float hours = 0.5f;\n        System.out.println("Speed: " + (distance / hours) + " km/h");\n    }\n}' },
  quiz: [
    { q: 'Why does float f = 2.5; fail?', o: ['2.5 is too big', '2.5 is a double literal; it needs f', 'float can’t hold decimals', 'It needs L'], a: 1, why: 'Decimal literals are double. Java won’t silently shrink a double into a float.' },
    { q: 'About how many significant digits does float keep?', o: ['3', '7', '16', '32'], a: 1, why: 'Around 6–7. double keeps about 15–16.' },
    { q: 'How many bits is a float?', o: ['16', '32', '64', '8'], a: 1, why: 'float is 32-bit; double is 64-bit.' }
  ],
  drill: { prompt: 'Declare a float named rate with the value 0.75.', answer: 'float rate = 0.75f;' },
  recap: ['float = 32 bits, about 7 digits.', 'Needs the f suffix.', 'Prefer double unless memory is critical.'],
  mastery: ['I can declare floats correctly.', 'I know float’s precision limit.', 'I can explain when to choose float over double.']
},
'm2-l11': {
  objectives: ['Use double as the default decimal type', 'Understand floating-point rounding errors', 'Format decimal output'],
  intro: '<p><code>double</code> is a <strong>64-bit</strong> decimal type with about <strong>15–16 significant digits</strong>. Default value: <code>0.0</code>. Any decimal literal like <code>9.99</code> is a double automatically.</p><p>Computers store decimals in binary, so some values, like 0.1, can’t be stored exactly. Tiny rounding errors can appear.</p>',
  why: '<p>double is the type you’ll use for grades, averages, measurements and prices. Knowing about rounding errors stops you from being confused by results like 0.30000000000000004.</p>',
  syntax: 'double name = 9.99;\nString.format("%.2f", value)   // round for display to 2 decimals',
  breakdown: [['9.99', 'No suffix needed (an optional d or D exists).'], ['%.2f', 'Format code: a decimal number with 2 digits after the point.'], ['String.format', 'Builds formatted text. It doesn’t change the stored value.']],
  example: 'public class DoubleDemo {\n    public static void main(String[] args) {\n        double a = 0.1 + 0.2;\n        System.out.println(a);\n        double price = 49.5;\n        double total = price * 3;\n        System.out.println("Total: " + total);\n        System.out.println("Formatted: " + String.format("%.2f", a));\n    }\n}',
  lines: [['0.1 + 0.2', 'Neither value is exact in binary, so the result is slightly off.'], ['price * 3', '148.5, stored as a double.'], ['String.format("%.2f", a)', 'Shows a rounded to 2 decimals: 0.30.']],
  output: '0.30000000000000004\nTotal: 148.5\nFormatted: 0.30',
  practical: { text: 'A receipt line with proper peso formatting:', code: 'double subtotal = 3 * 12.75;\nSystem.out.println("Subtotal: ₱" + String.format("%.2f", subtotal));   // ₱38.25\nSystem.out.printf("Subtotal: ₱%.2f%n", subtotal);                     // same, using printf' },
  mistakes: ['Comparing doubles with ==: <code>0.1 + 0.2 == 0.3</code> is false.', 'Thinking String.format changes the variable. It only changes what’s shown.', 'Using double for exact money totals in serious systems; real apps use BigDecimal.'],
  guided: { task: 'Compute the average of 88, 92 and 79 as a double and print it with 2 decimals.', hints: ['Divide by 3.0 so the math is decimal.', 'Use String.format("%.2f", average).'] },
  independent: { task: 'Write <code>Change</code>: a customer pays 500.00 for items costing 3 × 89.75. Print the change with 2 decimals.', solution: 'public class Change {\n    public static void main(String[] args) {\n        double total = 3 * 89.75;\n        double change = 500.00 - total;\n        System.out.println("Change: " + String.format("%.2f", change));\n    }\n}' },
  quiz: [
    { q: 'What does System.out.println(0.1 + 0.2 == 0.3); print?', o: ['true', 'false', '0.3', 'Error'], a: 1, why: '0.1 + 0.2 is 0.30000000000000004, which isn’t exactly 0.3.' },
    { q: 'Which type is the literal 5.0?', o: ['float', 'int', 'double', 'long'], a: 2, why: 'Decimal literals are double unless they end in f.' },
    { q: 'String.format("%.1f", 2.36) returns…', o: ['2.3', '2.4', '2.36', '2'], a: 1, why: '%.1f rounds to one decimal place: 2.36 becomes 2.4.' }
  ],
  drill: { prompt: 'Write the expression that formats a double named total to 2 decimal places.', answer: 'String.format("%.2f", total)' },
  recap: ['double = 64 bits, about 16 digits, default for decimals.', 'Some decimals aren’t exact, so avoid == with doubles.', 'Use %.2f to display rounded values.'],
  mastery: ['I use double for decimal values.', 'I can explain 0.30000000000000004.', 'I can format output to 2 decimals.']
},
'm2-l12': {
  objectives: ['Store single characters with char', 'Use escape sequences', 'Understand that chars are numbers underneath'],
  intro: '<p><code>char</code> stores <strong>one character</strong> in <strong>16 bits</strong> using Unicode. Default value: <code>\'\\u0000\'</code>. A char literal uses <strong>single quotes</strong>: <code>\'A\'</code>.</p><p>Underneath, each char is a number (its Unicode code). <code>\'A\'</code> is 65, <code>\'a\'</code> is 97, <code>\'0\'</code> is 48.</p>',
  why: '<p>chars are used for grade letters, menu choices, and processing text one letter at a time, which you’ll do a lot in Module 6 (String).</p>',
  syntax: 'char letter = \'A\';\nchar newline = \'\\n\';\nchar code = 65;   // also \'A\'',
  breakdown: [['\'A\'', 'Single quotes, exactly one character.'], ['\'\\n\'', 'Escape sequence for a new line. Others: \\t tab, \\\' single quote, \\\\ backslash.'], ['char code = 65;', 'A number in range is stored as that character.']],
  example: 'public class CharDemo {\n    public static void main(String[] args) {\n        char grade = \'A\';\n        System.out.println("Grade: " + grade);\n        System.out.println(grade + 1);\n        grade++;\n        System.out.println("Next: " + grade);\n        System.out.println("Tab:\\tdone");\n    }\n}',
  lines: [['char grade = \'A\';', 'Stores the letter A (code 65).'], ['grade + 1', 'Arithmetic turns the char into an int: 66.'], ['grade++;', 'Increments the code and keeps the char type, so it becomes B.'], ['"Tab:\\tdone"', '\\t inserts a tab inside text.']],
  output: 'Grade: A\n66\nNext: B\nTab:\tdone',
  practical: { text: 'Menu choices in console programs:', code: 'char choice = \'2\';\nif (choice == \'1\') {\n    System.out.println("Add student");\n} else if (choice == \'2\') {\n    System.out.println("View students");\n}' },
  mistakes: ['Using double quotes: <code>char c = "A";</code> is a String, so it’s an error.', 'Putting two characters in a char: <code>\'AB\'</code>.', 'Being surprised that <code>\'A\' + 1</code> prints 66 instead of B.', 'Confusing <code>\'5\'</code> (the character, code 53) with <code>5</code> (the number).'],
  guided: { task: 'Print the numeric codes of A, Z, a and z.', hints: ['Use <code>(int) \'A\'</code> to see the number. (Casting is explained in lesson 18.)', 'Notice uppercase and lowercase are 32 apart.'] },
  independent: { task: 'Write <code>Initials</code> storing your first and last initials as chars and printing them like “R.M.”.', solution: 'public class Initials {\n    public static void main(String[] args) {\n        char first = \'R\';\n        char last = \'M\';\n        System.out.println(first + "." + last + ".");\n    }\n}' },
  quiz: [
    { q: 'Which is a valid char?', o: ['char c = "x";', 'char c = \'xy\';', 'char c = \'x\';', 'char c = x;'], a: 2, why: 'One character in single quotes. Double quotes make a String; the last one refers to a variable named x.' },
    { q: 'What does System.out.println(\'A\' + 2); print?', o: ['A2', 'C', '67', 'Error'], a: 2, why: 'Adding a number to a char gives an int: 65 + 2 = 67.' },
    { q: 'Which escape sequence makes a new line?', o: ['\\t', '\\n', '\\\\', '\\r\\t'], a: 1, why: '\\n is newline; \\t is tab; \\\\ prints one backslash.' }
  ],
  drill: { prompt: 'Declare a char named answer holding the letter Y.', answer: 'char answer = \'Y\';' },
  recap: ['char = one Unicode character, 16 bits.', 'Single quotes; double quotes are Strings.', 'chars are numbers underneath (A = 65).', 'Escape sequences: \\n, \\t, \\\', \\\\.'],
  mastery: ['I can declare chars correctly.', 'I can predict char arithmetic results.', 'I can use \\n and \\t in output.']
},
'm2-l13': {
  objectives: ['Store true/false values with boolean', 'Create booleans from comparisons', 'Know what boolean can’t do in Java'],
  intro: '<p><code>boolean</code> holds only <strong>true</strong> or <strong>false</strong>. Default value (for fields): <code>false</code>. Its size isn’t precisely defined by Java; what matters is the two values.</p><p>Comparisons such as <code>age >= 18</code> produce a boolean result.</p>',
  why: '<p>Every decision your programs make, such as passed or failed, in stock or not, or logged in, depends on booleans. They power the if statements and loops in Module 4.</p>',
  syntax: 'boolean name = true;\nboolean result = (a > b);',
  breakdown: [['true / false', 'Lowercase keywords. True or TRUE won’t compile.'], ['a > b', 'A comparison; its result is a boolean.'], ['no 0/1', 'Unlike C, Java won’t treat 0 or 1 as booleans.']],
  example: 'public class BoolDemo {\n    public static void main(String[] args) {\n        int score = 82;\n        boolean passed = score >= 75;\n        boolean perfect = score == 100;\n        System.out.println("Passed: " + passed);\n        System.out.println("Perfect: " + perfect);\n    }\n}',
  lines: [['score >= 75', 'Is 82 at least 75? Yes, so true.'], ['score == 100', '== compares. 82 isn’t 100, so false.']],
  output: 'Passed: true\nPerfect: false',
  practical: { text: 'Store flags, then use them in decisions:', code: 'int stock = 0;\nboolean inStock = stock > 0;\nif (inStock) {\n    System.out.println("Available");\n} else {\n    System.out.println("Out of stock");\n}' },
  mistakes: ['<code>boolean b = 1;</code> is an error; Java needs true or false.', 'Writing <code>True</code> or <code>"true"</code>; the quoted one is a String.', 'Confusing <code>=</code> (assign) with <code>==</code> (compare).'],
  guided: { task: 'Create booleans for “age is at least 18” and “has ID”, then print both.', hints: ['<code>boolean adult = age >= 18;</code>', 'hasId can be set directly to true or false.'] },
  independent: { task: 'Write <code>Budget</code>: a price of 1250.0 and a budget of 1000.0. Print whether the item is affordable.', solution: 'public class Budget {\n    public static void main(String[] args) {\n        double price = 1250.0;\n        double budget = 1000.0;\n        boolean affordable = price <= budget;\n        System.out.println("Affordable: " + affordable);\n    }\n}' },
  quiz: [
    { q: 'Which is a valid boolean declaration?', o: ['boolean ok = 1;', 'boolean ok = "true";', 'boolean ok = true;', 'boolean ok = True;'], a: 2, why: 'Only the lowercase keywords true and false work.' },
    { q: 'int x = 10; boolean b = x < 5; b is…', o: ['true', 'false', '5', 'Error'], a: 1, why: '10 is not less than 5.' },
    { q: 'Default value of a boolean field is…', o: ['true', 'false', 'null', '0'], a: 1, why: 'Fields of type boolean default to false. Local booleans have no default.' }
  ],
  drill: { prompt: 'Declare a boolean named isMember set to false.', answer: 'boolean isMember = false;' },
  recap: ['boolean holds true or false only.', 'Comparisons produce booleans.', 'No 0/1 in place of booleans.', '= assigns, == compares.'],
  mastery: ['I can create booleans from comparisons.', 'I know boolean’s only valid values.', 'I won’t mix up = and ==.']
},
'm2-l14': {
  objectives: ['Explain non-primitive (reference) types', 'Compare primitives and references', 'Recognize String, arrays and classes as reference types'],
  intro: '<p><strong>Non-primitive types</strong> (also called <strong>reference types</strong>) include <code>String</code>, arrays, and every class, including ones you write. A reference variable doesn’t hold the object itself; it holds the <strong>address</strong> of where the object lives in memory.</p><p>Differences from primitives:</p><ul><li>Names start with a capital letter (String, Scanner, Student).</li><li>They can have <strong>methods</strong> (<code>name.length()</code>).</li><li>They can be <code>null</code>, meaning “points to nothing”. Default for fields is null.</li></ul>',
  why: '<p>Most of Java, from Strings to collections to your own classes, is reference types. Understanding them prevents the most common runtime error in Java: NullPointerException.</p>',
  syntax: 'String text = "hello";\nint[] numbers = {1, 2, 3};\nScanner sc = new Scanner(System.in);',
  breakdown: [['String', 'A class, special because it allows literals in quotes.'], ['int[]', 'An array is a reference type even when it holds primitives.'], ['new', 'Creates an object and returns its reference.'], ['null', 'A reference to nothing. Calling a method on it throws NullPointerException.']],
  example: 'public class RefDemo {\n    public static void main(String[] args) {\n        String name = "Rokui";\n        System.out.println(name.length());\n        System.out.println(name.toUpperCase());\n        int[] scores = {90, 85, 77};\n        System.out.println(scores.length);\n        String empty = null;\n        System.out.println(empty);\n    }\n}',
  lines: [['name.length()', 'Reference types have methods; this returns 5.'], ['name.toUpperCase()', 'Returns a new String in capitals.'], ['scores.length', 'Arrays have a length property (no parentheses).'], ['String empty = null;', 'Points to nothing. Printing it shows “null”, but <code>empty.length()</code> would crash.']],
  output: '5\nROKUI\n3\nnull',
  practical: { text: 'Primitives vs references side by side:', code: 'int qty = 5;              // primitive: the value 5 itself\nString item = "Pen";       // reference: points to a String object\n// qty.length();           // error: primitives have no methods\nSystem.out.println(item.length());   // 3' },
  mistakes: ['Calling a method on null: <code>String s = null; s.length();</code> throws NullPointerException.', 'Thinking int[] is primitive because it holds ints.', 'Trying to call methods on primitives, like <code>age.toString()</code> on an int.'],
  guided: { task: 'Create a String with your full name and print its length and uppercase version.', hints: ['Use .length() and .toUpperCase().', 'Spaces count toward the length.'] },
  independent: { task: 'Write <code>Refs</code> with a String school name and an int[] of three grades. Print the name’s length and the number of grades.', solution: 'public class Refs {\n    public static void main(String[] args) {\n        String school = "TESDA";\n        int[] grades = {88, 91, 79};\n        System.out.println(school.length());\n        System.out.println(grades.length);\n    }\n}' },
  quiz: [
    { q: 'Which is a reference type?', o: ['int', 'double', 'String', 'boolean'], a: 2, why: 'String is a class. The others are primitives.' },
    { q: 'What does a reference variable store?', o: ['The object itself', 'The address of the object', 'Only numbers', 'Nothing'], a: 1, why: 'It points to where the object is in memory.' },
    { q: 'String s = null; s.length(); causes…', o: ['0', 'null', 'NullPointerException', 'A compile error'], a: 2, why: 'It compiles, but at runtime there’s no object to call length() on.' }
  ],
  drill: { prompt: 'Declare a String named city set to null.', answer: 'String city = null;' },
  recap: ['Reference types: String, arrays, classes.', 'They store an address, not the value itself.', 'They have methods and can be null.', 'Calling a method on null throws NullPointerException.'],
  mastery: ['I can tell primitive from reference types.', 'I know what null means.', 'I can explain NullPointerException.']
}
});

/* Module 2, lessons 15–18 */
Object.assign(window.LESSON_CONTENT, {
'm2-l15': {
  objectives: ['Explain how reference variables point to objects', 'Predict what happens when two references share one object', 'Know why == on objects compares addresses'],
  intro: '<p>A <strong>reference variable</strong> holds an arrow to an object, not the object itself. When you copy a reference with <code>b = a</code>, you copy the <strong>arrow</strong>, so both variables now point to the <strong>same object</strong>. Changing the object through one variable is visible through the other.</p><p>Primitives work differently: copying an int copies the number itself, so the two variables stay independent.</p>',
  why: '<p>This explains many “why did my other variable change?” bugs, and why you must compare Strings with <code>.equals()</code> instead of <code>==</code>.</p>',
  syntax: 'Type ref1 = new Type(...);\nType ref2 = ref1;      // both point to the same object\nref1 == ref2           // true: same address',
  breakdown: [['new', 'Creates a new object in memory (the heap).'], ['ref2 = ref1', 'Copies the address. No new object is made.'], ['==', 'For references, checks whether both point to the same object, not whether contents match.'], ['.equals()', 'Compares contents (for String and many classes).']],
  example: 'public class SharedRef {\n    public static void main(String[] args) {\n        int x = 5;\n        int y = x;\n        y = 10;\n        System.out.println("x = " + x);\n\n        int[] a = {1, 2, 3};\n        int[] b = a;\n        b[0] = 99;\n        System.out.println("a[0] = " + a[0]);\n    }\n}',
  lines: [['int y = x; y = 10;', 'y gets its own copy of 5, then changes to 10. x stays 5.'], ['int[] b = a;', 'b points to the same array as a.'], ['b[0] = 99;', 'Changes the shared array, so a[0] is now 99 too.']],
  output: 'x = 5\na[0] = 99',
  practical: { text: 'Comparing Strings: == checks the arrow, equals checks the text.', code: 'String s1 = new String("pen");\nString s2 = new String("pen");\nSystem.out.println(s1 == s2);        // false: two different objects\nSystem.out.println(s1.equals(s2));   // true: same text' },
  mistakes: ['Thinking <code>b = a</code> makes a copy of an array or object.', 'Comparing Strings with <code>==</code>. It can seem to work with literals, then fail with user input.', 'Forgetting a reference can be null before calling a method on it.'],
  guided: { task: 'Make two arrays a and b where b = a. Change b[1] and print a[1]. Then create b with its own values and repeat.', hints: ['For a real copy, use <code>int[] b = {1, 2, 3};</code> (a separate object).', 'Compare the two outputs.'] },
  independent: { task: 'Write <code>Compare</code> that reads two identical words into new String objects and prints the results of == and equals.', solution: 'public class Compare {\n    public static void main(String[] args) {\n        String w1 = new String("java");\n        String w2 = new String("java");\n        System.out.println(w1 == w2);\n        System.out.println(w1.equals(w2));\n    }\n}' },
  quiz: [
    { q: 'int[] a = {4, 5}; int[] b = a; b[0] = 7; What is a[0]?', o: ['4', '5', '7', 'Error'], a: 2, why: 'a and b point to the same array, so the change shows through both.' },
    { q: 'int p = 3; int q = p; q++; What is p?', o: ['3', '4', '0', 'Error'], a: 0, why: 'Primitives are copied by value. Changing q doesn’t affect p.' },
    { q: 'To check if two Strings have the same text, use…', o: ['==', '=', '.equals()', '.length()'], a: 2, why: '== compares references. equals compares the characters.' }
  ],
  drill: { prompt: 'Write the expression that checks whether String a has the same text as String b.', answer: 'a.equals(b)' },
  recap: ['References hold addresses.', 'Copying a reference shares the object.', 'Copying a primitive copies the value.', 'Use equals for content, == for “same object”.'],
  mastery: ['I can predict shared-reference results.', 'I know why == fails for String content.', 'I can explain primitive vs reference copying.']
},
'm2-l16': {
  objectives: ['Describe the kinds of type conversion in Java', 'Convert between numbers and Strings', 'Recognize automatic promotion in expressions'],
  intro: '<p><strong>Type conversion</strong> means changing a value from one type to another. Java has several kinds:</p><ul><li><strong>Widening</strong> (implicit): small type to bigger type, done automatically (lesson 17).</li><li><strong>Narrowing</strong> (explicit): big type to smaller type, needs a cast (lesson 18).</li><li><strong>Promotion</strong> in expressions: mixing types makes Java use the bigger type, e.g. int + double gives double.</li><li><strong>String conversion</strong>: <code>"Age: " + 20</code> turns 20 into text; <code>Integer.parseInt("20")</code> turns text into a number.</li></ul>',
  why: '<p>User input from Scanner.nextLine(), text files and databases often arrives as text. You’ll convert it into numbers before doing math, and back into text for display.</p>',
  syntax: 'double d = intValue;                 // widening\nint i = (int) doubleValue;           // narrowing (cast)\nint n = Integer.parseInt("42");      // String → int\nString s = String.valueOf(42);       // int → String',
  breakdown: [['Integer.parseInt', 'Converts digits in a String to an int. Non-digits cause NumberFormatException.'], ['Double.parseDouble', 'Same, for decimals.'], ['String.valueOf', 'Turns any value into a String.'], ['"" + value', 'A quick (less clear) way to make a String.']],
  example: 'public class Convert {\n    public static void main(String[] args) {\n        int x = 10;\n        double d = x;\n        System.out.println(d);\n        String text = "25";\n        int n = Integer.parseInt(text);\n        System.out.println(n + 5);\n        System.out.println(text + 5);\n        System.out.println(x / 4 + " vs " + x / 4.0);\n    }\n}',
  lines: [['double d = x;', 'Widening: 10 becomes 10.0 automatically.'], ['Integer.parseInt(text)', 'Text "25" becomes the number 25, so n + 5 is 30.'], ['text + 5', 'With a String, + joins: "255".'], ['x / 4 vs x / 4.0', 'int / int gives 2; with a double, the int is promoted and the result is 2.5.']],
  output: '10.0\n30\n255\n2 vs 2.5',
  practical: { text: 'Reading a number typed by the user as text, then using it:', code: 'Scanner sc = new Scanner(System.in);\nSystem.out.print("Quantity: ");\nString input = sc.nextLine();\nint qty = Integer.parseInt(input);\nSystem.out.println("Total: " + (qty * 12.5));' },
  mistakes: ['Doing math on a numeric String: <code>"25" + 5</code> gives "255".', '<code>Integer.parseInt("12.5")</code> or <code>parseInt("abc")</code> throws NumberFormatException.', 'Forgetting that the order matters: <code>1 + 2 + "x"</code> is "3x", but <code>"x" + 1 + 2</code> is "x12".'],
  guided: { task: 'Convert the String "3.75" into a double, multiply it by 4, and print the result.', hints: ['Use Double.parseDouble.', 'The answer is 15.0.'] },
  independent: { task: 'Write <code>Join</code> that prints the results of <code>1 + 2 + "A"</code> and <code>"A" + 1 + 2</code>. Predict them first.', solution: 'public class Join {\n    public static void main(String[] args) {\n        System.out.println(1 + 2 + "A");   // 3A\n        System.out.println("A" + 1 + 2);   // A12\n    }\n}' },
  quiz: [
    { q: 'What does Integer.parseInt("40") + 2 give?', o: ['402', '42', '"42"', 'Error'], a: 1, why: 'parseInt returns the int 40, so + adds.' },
    { q: 'What is the type of 3 + 2.0?', o: ['int', 'double', 'float', 'String'], a: 1, why: 'The int is promoted to double, so the result is 5.0.' },
    { q: 'Integer.parseInt("seven") causes…', o: ['7', '0', 'NumberFormatException', 'A compile error'], a: 2, why: 'It compiles, but the text isn’t digits, so it fails when running.' }
  ],
  drill: { prompt: 'Write the statement that converts the String input into an int named age.', answer: 'int age = Integer.parseInt(input);' },
  recap: ['Widening is automatic; narrowing needs a cast.', 'Mixed expressions use the bigger type.', 'parseInt / parseDouble: String → number.', 'String.valueOf or + "": value → String.'],
  mastery: ['I can convert Strings to numbers and back.', 'I can predict mixed-type expression results.', 'I know when NumberFormatException happens.']
},
'm2-l17': {
  objectives: ['Know the widening order of primitive types', 'Identify safe automatic conversions', 'Recognize where widening can still lose precision'],
  intro: '<p><strong>Implicit casting</strong> (widening) happens automatically when you store a smaller type in a bigger one. No data is lost, so Java does it for you.</p><p>Widening order:</p><p><code>byte → short → int → long → float → double</code>, and <code>char → int</code>.</p><p><code>boolean</code> can never be converted to or from numbers.</p>',
  why: '<p>Widening is why <code>double avg = sum / 2.0;</code> and <code>long big = count;</code> work without extra code. Knowing the order also tells you exactly when you’ll need an explicit cast.</p>',
  syntax: 'int i = 100;\nlong l = i;      // int → long\ndouble d = l;    // long → double',
  breakdown: [['left → right', 'Any type can widen to a type further right in the order.'], ['char → int', 'A char widens to its Unicode number.'], ['long → float', 'Allowed automatically, but very large longs may lose some precision.']],
  example: 'public class Widen {\n    public static void main(String[] args) {\n        byte b = 20;\n        int i = b;\n        long l = i;\n        float f = l;\n        double d = f;\n        char c = \'A\';\n        int code = c;\n        System.out.println(i + " " + l + " " + f + " " + d);\n        System.out.println("Code of A: " + code);\n    }\n}',
  lines: [['int i = b;', 'byte → int, automatically.'], ['float f = l;', 'long → float prints as 20.0.'], ['int code = c;', 'char → int gives 65.']],
  output: '20 20 20.0 20.0\nCode of A: 65',
  practical: { text: 'Widening in calculations: storing an int total into a double for an average.', code: 'int total = 263;\nint count = 3;\ndouble average = total / (double) count;   // count widened… after a cast\ndouble asDouble = total;                     // pure widening: 263.0\nSystem.out.println(average + " " + asDouble);' },
  mistakes: ['Expecting <code>double avg = 7 / 2;</code> to give 3.5. The int division happens first (3), then widening makes it 3.0.', 'Trying to widen boolean into int.', 'Thinking char → short is automatic. It isn’t, because char has no negative values.'],
  guided: { task: 'Assign an int to a long, a float and a double, and print each one.', hints: ['No casts are needed.', 'Notice when “.0” appears.'] },
  independent: { task: 'Write <code>Widening</code> storing the char \'z\' into an int and a double, printing both.', solution: 'public class Widening {\n    public static void main(String[] args) {\n        char letter = \'z\';\n        int asInt = letter;\n        double asDouble = letter;\n        System.out.println(asInt + " " + asDouble);   // 122 122.0\n    }\n}' },
  quiz: [
    { q: 'Which assignment is automatic (no cast needed)?', o: ['int i = 5L;', 'float f = 2.5;', 'double d = 7;', 'byte b = 300;'], a: 2, why: 'int → double is widening. The others go from a bigger type to a smaller one, or the value is out of range.' },
    { q: 'double d = 9 / 2; What is d?', o: ['4.5', '4.0', '4', '5.0'], a: 1, why: 'int division gives 4 first; widening to double makes it 4.0.' },
    { q: 'Can a boolean be widened to int?', o: ['Yes', 'No', 'Only true', 'Only with a cast'], a: 1, why: 'boolean isn’t a number type, so it can’t be converted to or from numbers at all.' }
  ],
  drill: { prompt: 'Type the widening order of the six numeric types using arrows (->).', answer: 'byte -> short -> int -> long -> float -> double' },
  recap: ['Widening = small to big, automatic, safe.', 'Order: byte, short, int, long, float, double; char widens to int.', 'Integer division happens before widening.', 'boolean never converts.'],
  mastery: ['I can recite the widening order.', 'I can tell which assignments need no cast.', 'I can explain why 9 / 2 stored in a double is 4.0.']
},
'm2-l18': {
  objectives: ['Narrow values with explicit casts', 'Predict truncation and overflow from casting', 'Use casts to fix integer division'],
  intro: '<p><strong>Explicit casting</strong> (narrowing) converts a bigger type into a smaller one. Because data can be lost, Java makes you write the target type in parentheses: <code>(int) 9.99</code>.</p><p>What can be lost:</p><ul><li><strong>Decimals are cut off</strong> (truncated, not rounded): <code>(int) 9.99</code> is 9.</li><li><strong>Out-of-range values wrap</strong>: <code>(byte) 130</code> is -126.</li></ul>',
  why: '<p>You’ll cast to get whole numbers from decimals, convert chars and codes, and, most often, to get correct averages: <code>(double) sum / count</code>.</p>',
  syntax: 'targetType name = (targetType) value;',
  breakdown: [['(int)', 'The cast operator: write the type in parentheses before the value.'], ['truncation', 'Decimal part removed. Use Math.round() if you want rounding.'], ['precedence', 'A cast applies to the value right after it: <code>(double) a / b</code> casts a first, then divides.']],
  example: 'public class Narrow {\n    public static void main(String[] args) {\n        double price = 9.99;\n        int whole = (int) price;\n        System.out.println(whole);\n        System.out.println((char) 66);\n        System.out.println((byte) 130);\n        int sum = 7, count = 2;\n        System.out.println((double) sum / count);\n        System.out.println((double) (sum / count));\n    }\n}',
  lines: [['(int) price', 'Cuts off .99, giving 9.'], ['(char) 66', 'The code 66 as a character: B.'], ['(byte) 130', '130 is past 127, so it wraps to -126.'], ['(double) sum / count', 'sum becomes 7.0 first, so the division is decimal: 3.5.'], ['(double) (sum / count)', 'The int division happens first (3), then it’s cast to 3.0.']],
  output: '9\nB\n-126\n3.5\n3.0',
  practical: { text: 'Rounding instead of truncating, and safe averages:', code: 'double total = 87.6;\nint truncated = (int) total;               // 87\nlong rounded = Math.round(total);          // 88\nint score1 = 85, score2 = 90;\ndouble avg = (score1 + score2) / 2.0;      // 87.5' },
  mistakes: ['Expecting <code>(int) 4.9</code> to be 5. It’s 4.', 'Casting after the division: <code>(double) (a / b)</code> is too late.', 'Casting large numbers into byte or short and getting strange negative values.'],
  guided: { task: 'Compute the average of the ints 15, 20 and 22 correctly using a cast.', hints: ['Store the sum in an int first.', 'Cast the sum, not the result: (double) sum / 3.'] },
  independent: { task: 'Write <code>Pesos</code> that takes a double amount 257.85 and prints the whole pesos and the centavos separately.', solution: 'public class Pesos {\n    public static void main(String[] args) {\n        double amount = 257.85;\n        int pesos = (int) amount;\n        long centavos = Math.round((amount - pesos) * 100);\n        System.out.println(pesos + " pesos, " + centavos + " centavos");\n    }\n}' },
  quiz: [
    { q: 'What is (int) 7.8?', o: ['8', '7', '7.0', 'Error'], a: 1, why: 'Casting truncates the decimal part. It doesn’t round.' },
    { q: 'int a = 5, b = 2; What is (double) a / b?', o: ['2.0', '2.5', '2', '3.0'], a: 1, why: 'a is cast to 5.0 first, so the division keeps decimals.' },
    { q: 'Which line needs an explicit cast?', o: ['long l = 10;', 'double d = 3;', 'int i = 3.5;', 'float f = 2;'], a: 2, why: 'double → int is narrowing, so you must write (int). The others are widening.' }
  ],
  drill: { prompt: 'Write the statement that stores the double value total into an int named whole.', answer: 'int whole = (int) total;' },
  recap: ['Narrowing needs (type) before the value.', 'Decimals are truncated, not rounded.', 'Out-of-range values wrap.', 'Cast before dividing: (double) sum / count.'],
  mastery: ['I can write explicit casts.', 'I can predict truncation and wrap results.', 'I always cast correctly for averages.']
}
});

/* Module 2, lessons 19–22 */
Object.assign(window.LESSON_CONTENT, {
'm2-l19': {
  objectives: ['Create constants with final', 'Follow the UPPER_CASE naming convention', 'Know what final does and doesn’t protect'],
  intro: '<p>A variable declared with <code>final</code> can be assigned <strong>only once</strong>. After that, any attempt to change it is a compile error. That makes it a <strong>constant</strong>.</p><p>Constants shared by a whole class are usually written <code>static final</code> and named in <strong>UPPER_CASE</strong> with underscores: <code>TAX_RATE</code>, <code>MAX_STUDENTS</code>.</p>',
  why: '<p>Constants remove “magic numbers” from your code. If the VAT rate changes, you update one line instead of hunting through every calculation, and nobody can change it by accident.</p>',
  syntax: 'final double PI_APPROX = 3.14;\nstatic final int MAX_STUDENTS = 40;   // class-level constant',
  breakdown: [['final', 'The variable can’t be reassigned after its first value.'], ['static final', 'One shared constant for the whole class (lesson 22 explains static).'], ['UPPER_CASE', 'Convention for constants, with words separated by underscores.']],
  example: 'public class Vat {\n    static final double VAT_RATE = 0.12;\n\n    public static void main(String[] args) {\n        double price = 500.0;\n        double vat = price * VAT_RATE;\n        System.out.println("VAT: " + vat);\n        System.out.println("Total: " + (price + vat));\n        // VAT_RATE = 0.15;   // compile error: cannot assign a value to final variable\n    }\n}',
  lines: [['static final double VAT_RATE = 0.12;', 'A class-level constant: 12% VAT.'], ['price * VAT_RATE', 'The name explains the number, unlike writing 0.12.'], ['// VAT_RATE = 0.15;', 'Uncommenting this line causes a compile error.']],
  output: 'VAT: 60.0\nTotal: 560.0',
  practical: { text: 'A final local variable can be assigned later, but only once:', code: 'final String grade;\nint score = 88;\nif (score >= 75) {\n    grade = "PASSED";\n} else {\n    grade = "FAILED";\n}\nSystem.out.println(grade);\n// grade = "X";   // error: already assigned' },
  mistakes: ['Trying to reassign a final variable.', 'Using camelCase for constants (works, but breaks convention).', 'Thinking a final reference makes the object unchangeable: <code>final int[] a = {1};</code> still allows <code>a[0] = 5;</code>, only <code>a = …</code> is blocked.'],
  guided: { task: 'Replace the magic number in <code>double total = qty * 15.0;</code> with a constant for the sticker price.', hints: ['Declare <code>static final double STICKER_PRICE = 15.0;</code> above main.', 'Use the constant in the calculation.'] },
  independent: { task: 'Write <code>Seats</code> with a constant MAX_SEATS = 30 and a variable enrolled = 26. Print the remaining seats.', solution: 'public class Seats {\n    static final int MAX_SEATS = 30;\n\n    public static void main(String[] args) {\n        int enrolled = 26;\n        System.out.println("Remaining: " + (MAX_SEATS - enrolled));\n    }\n}' },
  quiz: [
    { q: 'What happens if you reassign a final variable?', o: ['It changes', 'Compile error', 'Runtime error', 'It’s ignored'], a: 1, why: 'The compiler blocks a second assignment to a final variable.' },
    { q: 'Which name follows constant convention?', o: ['maxScore', 'MaxScore', 'MAX_SCORE', 'max_score'], a: 2, why: 'Constants use UPPER_CASE with underscores.' },
    { q: 'final int[] nums = {1, 2}; Which line compiles?', o: ['nums = new int[3];', 'nums[0] = 9;', 'Neither', 'Both'], a: 1, why: 'final locks the reference, not the contents. You can’t point nums elsewhere, but you can change its elements.' }
  ],
  drill: { prompt: 'Declare a class-level constant TAX_RATE of type double with value 0.12.', answer: 'static final double TAX_RATE = 0.12;' },
  recap: ['final = assign once.', 'Class constants: static final, UPPER_CASE.', 'Constants replace magic numbers.', 'final references can still have changeable contents.'],
  mastery: ['I can create constants.', 'I name constants correctly.', 'I know what final protects and what it doesn’t.']
},
'm2-l20': {
  objectives: ['Define local variables', 'Understand scope: where a variable can be used', 'Know that local variables have no defaults'],
  intro: '<p>A <strong>local variable</strong> is declared inside a method, constructor, or block (like an if or loop). It exists only from its declaration to the closing <code>}</code> of that block. That range is its <strong>scope</strong>.</p><p>Local variables:</p><ul><li>must be initialized before use (no default values),</li><li>can’t have access modifiers like public or static,</li><li>disappear when the block ends.</li></ul>',
  why: '<p>Most variables you write are local. Scope errors (“cannot find symbol”) are among the most common beginner mistakes, especially with variables declared inside if blocks and loops.</p>',
  syntax: 'void method() {\n    int local = 0;      // visible from here…\n    if (true) {\n        int inner = 1;  // visible only inside this if block\n    }\n}                       // …to here',
  breakdown: [['scope', 'From the declaration to the end of the enclosing { }.'], ['inner blocks', 'Can see variables from outer blocks, but not the other way around.'], ['no modifiers', '<code>public int x = 1;</code> inside a method is an error.']],
  example: 'public class Scope {\n    public static void main(String[] args) {\n        int total = 0;\n        if (total == 0) {\n            int bonus = 5;\n            total = total + bonus;\n        }\n        System.out.println("Total: " + total);\n        // System.out.println(bonus);   // error: cannot find symbol\n    }\n}',
  lines: [['int total = 0;', 'Local to main, so visible everywhere in main after this line.'], ['int bonus = 5;', 'Local to the if block only.'], ['total = total + bonus;', 'Inside the block, both are visible.'], ['// println(bonus)', 'Outside the block, bonus no longer exists.']],
  output: 'Total: 5',
  practical: { text: 'Declare a variable in the outer scope if you need it after the block:', code: 'String message;   // declared outside\nint stock = 3;\nif (stock > 0) {\n    message = "Available";\n} else {\n    message = "Sold out";\n}\nSystem.out.println(message);   // works' },
  mistakes: ['Using a variable after the block where it was declared.', 'Declaring the same name in an inner block when the outer one already has it: “variable already defined”.', 'Reading a local variable that might not have been assigned on every path.'],
  guided: { task: 'Move <code>int bonus</code> outside the if block in the Scope example so you can print it at the end.', hints: ['Declare <code>int bonus = 0;</code> before the if.', 'Inside the if, just assign: <code>bonus = 5;</code>'] },
  independent: { task: 'Write <code>Discount</code>: declare a double rate before an if. Set it to 0.10 if items >= 5, otherwise 0.0. Print rate after the if.', solution: 'public class Discount {\n    public static void main(String[] args) {\n        int items = 6;\n        double rate;\n        if (items >= 5) {\n            rate = 0.10;\n        } else {\n            rate = 0.0;\n        }\n        System.out.println("Rate: " + rate);\n    }\n}' },
  quiz: [
    { q: 'Where is a local variable visible?', o: ['The whole program', 'The whole class', 'From its declaration to the end of its block', 'Only on its own line'], a: 2, why: 'Scope ends at the closing brace of the block where it was declared.' },
    { q: 'Do local variables get default values?', o: ['Yes, 0 or null', 'No, they must be assigned before use', 'Only ints', 'Only Strings'], a: 1, why: 'Only fields get defaults. Reading an unassigned local is a compile error.' },
    { q: 'Which is invalid inside a method?', o: ['int x = 1;', 'final int x = 1;', 'public int x = 1;', 'double x;'], a: 2, why: 'Access modifiers can’t be used on local variables. final is allowed.' }
  ],
  drill: { prompt: 'Type the error message Java shows when you use a variable outside its scope (two words + one word).', answer: 'cannot find symbol' },
  recap: ['Local = declared inside a method or block.', 'Scope ends at the block’s closing brace.', 'No defaults; assign before use.', 'No access modifiers on locals.'],
  mastery: ['I can identify a variable’s scope.', 'I can fix “cannot find symbol” scope errors.', 'I know locals need initializing.']
},
'm2-l21': {
  objectives: ['Define instance variables (fields)', 'Know their default values', 'See that each object has its own copy'],
  intro: '<p>An <strong>instance variable</strong> (or <strong>field</strong>) is declared inside a class but <strong>outside any method</strong>, without <code>static</code>. Every object created from the class gets its <strong>own copy</strong>.</p><p>Unlike locals, fields get <strong>default values</strong>: 0 for numbers, 0.0 for decimals, false for boolean, \'\\u0000\' for char, and null for references.</p><p>(Objects are covered fully in Module 8; this lesson is a first look.)</p>',
  why: '<p>Fields store an object’s data: a student’s name, a product’s price, an account’s balance. They’re the foundation of object-oriented programming.</p>',
  syntax: 'class ClassName {\n    type fieldName;        // instance variable\n}\nClassName obj = new ClassName();\nobj.fieldName = value;',
  breakdown: [['fieldName', 'Declared in the class body, no static.'], ['new ClassName()', 'Creates an object with its own set of fields.'], ['obj.fieldName', 'The dot accesses a specific object’s field.']],
  example: 'class Student {\n    String name;\n    int grade;\n}\n\npublic class Fields {\n    public static void main(String[] args) {\n        Student s1 = new Student();\n        s1.name = "Ana";\n        s1.grade = 90;\n        Student s2 = new Student();\n        s2.name = "Ben";\n        System.out.println(s1.name + ": " + s1.grade);\n        System.out.println(s2.name + ": " + s2.grade);\n    }\n}',
  lines: [['class Student { String name; int grade; }', 'Two instance variables. A non-public class can sit in the same file.'], ['Student s1 = new Student();', 'Creates the first object with its own name and grade.'], ['s2.name = "Ben";', 'Sets only s2’s name. s1 is unaffected.'], ['s2.grade', 'Never assigned, so it has the default value 0.']],
  output: 'Ana: 90\nBen: 0',
  practical: { text: 'A product with its own price and stock per object:', code: 'class Product {\n    String name;\n    double price;\n    int stock;\n}\n// Product pen = new Product(); pen.price = 12.0;\n// Product ruler = new Product(); ruler.price = 25.0;' },
  mistakes: ['Expecting a change to one object’s field to affect another object.', 'Accessing an instance variable directly from static main without an object: “non-static variable cannot be referenced from a static context”.', 'Forgetting that unassigned String fields are null.'],
  guided: { task: 'Add a boolean field <code>enrolled</code> to Student. Print it for s1 without assigning it first.', hints: ['Declare <code>boolean enrolled;</code> in the class.', 'The default value is false.'] },
  independent: { task: 'Write a class <code>Book</code> with fields title and pages. In main, create two books with different values and print both.', solution: 'class Book {\n    String title;\n    int pages;\n}\n\npublic class Library {\n    public static void main(String[] args) {\n        Book b1 = new Book();\n        b1.title = "Java Basics";\n        b1.pages = 320;\n        Book b2 = new Book();\n        b2.title = "SQL Guide";\n        b2.pages = 210;\n        System.out.println(b1.title + " " + b1.pages);\n        System.out.println(b2.title + " " + b2.pages);\n    }\n}' },
  quiz: [
    { q: 'Where is an instance variable declared?', o: ['Inside main', 'Inside a class, outside methods, without static', 'Inside an if block', 'In an import'], a: 1, why: 'Fields live in the class body. Adding static makes it a static variable instead.' },
    { q: 'Default value of an unassigned String field?', o: ['""', '0', 'null', 'Error'], a: 2, why: 'Reference-type fields default to null.' },
    { q: 'Two Student objects: changing s1.name affects…', o: ['Both', 'Only s1', 'Only s2', 'Neither'], a: 1, why: 'Each object has its own copy of instance variables.' }
  ],
  drill: { prompt: 'Write the statement that creates a Student object named s.', answer: 'Student s = new Student();' },
  recap: ['Instance variables are fields without static.', 'Each object has its own copy.', 'Fields get default values; locals don’t.', 'Access them with object.field.'],
  mastery: ['I can declare instance variables.', 'I know their defaults.', 'I understand each object has separate fields.']
},
'm2-l22': {
  objectives: ['Define static (class) variables', 'Compare static and instance variables', 'Use a static counter shared by all objects'],
  intro: '<p>A <strong>static variable</strong> is declared in the class with the <code>static</code> keyword. There is <strong>only one copy</strong>, shared by the whole class and every object of it. It exists even if no object has been created.</p><p>Access it with the class name: <code>ClassName.variable</code>.</p><p>Comparison:</p><ul><li><strong>Local</strong>: inside a method; no default; lives during the block.</li><li><strong>Instance</strong>: one per object; default values; accessed through an object.</li><li><strong>Static</strong>: one per class; default values; accessed through the class.</li></ul>',
  why: '<p>Static variables hold shared information: a count of all students created, a school name used by everyone, or constants like <code>Math.PI</code>.</p>',
  syntax: 'class ClassName {\n    static type name = value;   // one shared copy\n}\nClassName.name               // access via class',
  breakdown: [['static', 'Belongs to the class, not to any single object.'], ['ClassName.name', 'Recommended way to access it.'], ['main is static', 'That’s why main can use static variables directly.']],
  example: 'class Student {\n    static int count = 0;   // shared\n    String name;            // per object\n\n    Student(String n) {\n        name = n;\n        count++;\n    }\n}\n\npublic class StaticDemo {\n    public static void main(String[] args) {\n        new Student("Ana");\n        new Student("Ben");\n        new Student("Cara");\n        System.out.println("Students created: " + Student.count);\n    }\n}',
  lines: [['static int count = 0;', 'One counter for the whole class.'], ['Student(String n) { ... }', 'A constructor (Module 12) runs each time an object is created.'], ['count++;', 'Every new student adds to the same shared counter.'], ['Student.count', 'Read through the class name: 3.']],
  output: 'Students created: 3',
  practical: { text: 'A shared setting used by all objects:', code: 'class Receipt {\n    static String storeName = "Rokui School Supplies";\n    double amount;\n}\n// Every Receipt prints the same storeName;\n// change Receipt.storeName once and all receipts use the new value.' },
  mistakes: ['Expecting each object to have its own copy of a static variable.', 'Accessing statics through an object (<code>s1.count</code>). It works, but it’s misleading.', 'Making everything static just to avoid creating objects.'],
  guided: { task: 'Add a static String <code>school</code> to Student and print it via the class name without creating any objects.', hints: ['<code>static String school = "TESDA";</code>', 'Print <code>Student.school</code>.'] },
  independent: { task: 'Write a class <code>Order</code> with a static int totalOrders that increases each time an Order is created. Create 4 orders and print the total.', solution: 'class Order {\n    static int totalOrders = 0;\n\n    Order() {\n        totalOrders++;\n    }\n}\n\npublic class Shop {\n    public static void main(String[] args) {\n        new Order();\n        new Order();\n        new Order();\n        new Order();\n        System.out.println("Orders: " + Order.totalOrders);\n    }\n}' },
  quiz: [
    { q: 'How many copies of a static variable exist?', o: ['One per object', 'One per class', 'One per method', 'None until main runs'], a: 1, why: 'Static variables belong to the class and are shared.' },
    { q: 'Recommended way to access static variable count in class Student?', o: ['count()', 'Student.count', 'new Student().count', 'Student->count'], a: 1, why: 'Use the class name. Going through an object works but hides that it’s shared.' },
    { q: 'Which variable type has NO default value?', o: ['static', 'instance', 'local', 'All have defaults'], a: 2, why: 'Only locals must be assigned before use.' }
  ],
  drill: { prompt: 'Declare a static int named count initialized to 0.', answer: 'static int count = 0;' },
  recap: ['static = one shared copy for the class.', 'Access with ClassName.variable.', 'Local, instance, static differ in where they live and how long.', 'Fields (instance and static) get defaults; locals don’t.'],
  mastery: ['I can declare and use static variables.', 'I can explain local vs instance vs static.', 'I can build a shared counter.']
}
});
