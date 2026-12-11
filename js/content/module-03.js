/* Module 3: Operators — lesson content (Java SE 8). */
window.LESSON_CONTENT = window.LESSON_CONTENT || {};
Object.assign(window.LESSON_CONTENT, {
'm3-l1': {
  objectives: ['Define operators and operands', 'Name the operator categories in Java', 'Tell unary, binary and ternary operators apart'],
  intro: '<p>An <strong>operator</strong> is a symbol that performs an action on values. The values it works on are <strong>operands</strong>. In <code>a + b</code>, <code>+</code> is the operator and <code>a</code>, <code>b</code> are operands.</p><p>Java’s operator groups (each gets its own lesson in this module): arithmetic, assignment, relational, logical, unary, increment/decrement, ternary, and bitwise.</p><p>By number of operands: <strong>unary</strong> (one: <code>-x</code>, <code>!done</code>), <strong>binary</strong> (two: <code>a * b</code>), and <strong>ternary</strong> (three: <code>cond ? a : b</code>).</p>',
  why: '<p>Every calculation, comparison and decision in a program is built from operators. Output-prediction exam questions are mostly about operators and their order.</p>',
  syntax: 'operand1 operator operand2     // binary:  a + b\noperator operand               // unary:   -a\ncondition ? value1 : value2    // ternary',
  breakdown: [['operand', 'A value, variable or expression the operator works on.'], ['expression', 'Operators and operands combined, producing one result: <code>price * qty</code>.'], ['result type', 'Depends on the operator: + on numbers gives a number, &gt; gives a boolean.']],
  example: 'public class OpsTour {\n    public static void main(String[] args) {\n        int a = 12, b = 5;\n        System.out.println(a + b);          // arithmetic\n        System.out.println(a > b);          // relational\n        System.out.println(a > 10 && b > 10); // logical\n        System.out.println(-a);             // unary\n        System.out.println(a > b ? "a" : "b"); // ternary\n    }\n}',
  lines: [['a + b', 'Binary arithmetic: 17.'], ['a > b', 'Relational: true.'], ['a > 10 && b > 10', 'Logical AND: true and false gives false.'], ['-a', 'Unary minus: -12.'], ['a > b ? "a" : "b"', 'Ternary: picks "a" because the condition is true.']],
  output: '17\ntrue\nfalse\n-12\na',
  practical: { text: 'A checkout line uses several operator kinds together:', code: 'double total = 3 * 45.0;              // arithmetic\nboolean freeShip = total >= 100;      // relational\nString note = freeShip ? "Free shipping" : "Add ₱50 shipping"; // ternary\nSystem.out.println(total + " - " + note);' },
  mistakes: ['Confusing = (assignment) with == (comparison).', 'Forgetting that + joins Strings once a String is involved.', 'Assuming operators run left to right always; precedence decides (lesson 10).'],
  guided: { task: 'For each expression, name the operator category: <code>x * 2</code>, <code>x == 3</code>, <code>!ok</code>, <code>x += 1</code>.', hints: ['* is arithmetic; == is relational.', '! is logical (and unary).', '+= is a compound assignment.'] },
  independent: { task: 'Write <code>Ops</code> with two ints p = 8 and q = 3. Print one result each from an arithmetic, relational and ternary operator.', solution: 'public class Ops {\n    public static void main(String[] args) {\n        int p = 8, q = 3;\n        System.out.println(p % q);\n        System.out.println(p != q);\n        System.out.println(p < q ? "p smaller" : "p not smaller");\n    }\n}' },
  quiz: [
    { q: 'In x * y, what are x and y?', o: ['Operators', 'Operands', 'Keywords', 'Literals only'], a: 1, why: 'The values an operator acts on are operands; * is the operator.' },
    { q: 'How many operands does a ternary operator take?', o: ['1', '2', '3', '4'], a: 2, why: 'A condition and two possible values.' },
    { q: 'What type does 5 > 3 produce?', o: ['int', 'boolean', 'String', 'double'], a: 1, why: 'Relational operators always produce true or false.' }
  ],
  drill: { prompt: 'Type the three operator kinds by number of operands, separated by commas.', answer: 'unary, binary, ternary' },
  recap: ['Operators act on operands to produce a result.', 'Categories: arithmetic, assignment, relational, logical, unary, inc/dec, ternary, bitwise.', 'Unary = 1 operand, binary = 2, ternary = 3.'],
  mastery: ['I can name the operator categories.', 'I can identify operands in an expression.', 'I know what result type each category gives.']
},
'm3-l2': {
  objectives: ['Use +, -, *, / and %', 'Predict integer vs decimal results', 'Apply % to real problems like even/odd'],
  intro: '<p>Java’s arithmetic operators:</p><ul><li><code>+</code> addition (also joins Strings)</li><li><code>-</code> subtraction</li><li><code>*</code> multiplication</li><li><code>/</code> division: int / int drops the decimal part</li><li><code>%</code> modulus (remainder): the result takes the sign of the left operand, so <code>-7 % 3</code> is <code>-1</code></li></ul><p>* / % are done before + and −, just like in math.</p>',
  why: '<p>Totals, averages, discounts, change, and checking even/odd numbers all come from these five operators. % alone appears in dozens of classic exercises.</p>',
  syntax: 'a + b    a - b    a * b    a / b    a % b',
  breakdown: [['/', 'Both ints → int result (truncated). One double → double result.'], ['%', 'Remainder after division. <code>n % 2 == 0</code> means n is even.'], ['divide by zero', 'int / 0 throws ArithmeticException; double / 0 gives Infinity.']],
  example: 'public class Arith {\n    public static void main(String[] args) {\n        int a = 17, b = 5;\n        System.out.println(a + b);\n        System.out.println(a - b);\n        System.out.println(a * b);\n        System.out.println(a / b);\n        System.out.println(a % b);\n        System.out.println(a / 5.0);\n        System.out.println(-17 % 5);\n    }\n}',
  lines: [['a / b', '17 / 5 with ints is 3.'], ['a % b', '17 = 3 × 5 + 2, so 2.'], ['a / 5.0', 'A double operand gives 3.4.'], ['-17 % 5', 'The sign follows the left operand: -2.']],
  output: '22\n12\n85\n3\n2\n3.4\n-2',
  practical: { text: 'Even/odd check and splitting into groups:', code: 'int n = 27;\nSystem.out.println(n % 2 == 0 ? "Even" : "Odd");   // Odd\nint students = 43, perGroup = 5;\nSystem.out.println(students / perGroup + " groups, " + students % perGroup + " extra");' },
  mistakes: ['Expecting <code>5 / 2</code> to be 2.5.', 'Writing <code>"Sum: " + a + b</code>, which joins as text (e.g. "Sum: 175"). Use <code>"Sum: " + (a + b)</code>.', 'Dividing an int by zero and crashing the program.'],
  guided: { task: 'Given 1234 seconds, print minutes and leftover seconds.', hints: ['Minutes: 1234 / 60.', 'Leftover: 1234 % 60.'] },
  independent: { task: 'Write <code>Digits</code> that prints the last digit and the remaining number of 4728 (e.g. 8 and 472).', solution: 'public class Digits {\n    public static void main(String[] args) {\n        int n = 4728;\n        System.out.println("Last digit: " + n % 10);\n        System.out.println("Rest: " + n / 10);\n    }\n}' },
  quiz: [
    { q: 'What is 23 % 4?', o: ['5', '3', '5.75', '2'], a: 1, why: '23 = 5 × 4 + 3.' },
    { q: 'What is 10 / 4 (both int)?', o: ['2.5', '2', '3', '2.0'], a: 1, why: 'Integer division truncates.' },
    { q: 'System.out.println("Total: " + 2 + 3); prints…', o: ['Total: 5', 'Total: 23', 'Total: 2 3', 'Error'], a: 1, why: 'Once the String is on the left, each + joins text.' }
  ],
  drill: { prompt: 'Write the boolean expression that checks whether int n is even.', answer: 'n % 2 == 0' },
  recap: ['+ - * / % are the arithmetic operators.', 'int / int truncates.', '% gives the remainder; sign follows the left operand.', 'Use parentheses when mixing math with String joining.'],
  mastery: ['I can predict any arithmetic result with ints and doubles.', 'I can use % for even/odd and digits.', 'I avoid the String + math trap.']
},
'm3-l3': {
  objectives: ['Use = and the compound assignment operators', 'Expand compound operators into long form', 'Know the hidden cast in compound assignment'],
  intro: '<p><code>=</code> stores the right side into the variable on the left. <strong>Compound assignment</strong> operators combine an operation with storing:</p><ul><li><code>x += 5</code> means <code>x = x + 5</code></li><li><code>x -= 5</code>, <code>x *= 5</code>, <code>x /= 5</code>, <code>x %= 5</code> work the same way.</li></ul><p>The whole right side is evaluated first: <code>x *= 2 + 3</code> means <code>x = x * (2 + 3)</code>.</p>',
  why: '<p>Running totals, counters and discounts use compound assignment everywhere, especially inside loops.</p>',
  syntax: 'variable = value;\nvariable += value;   // variable = variable + value',
  breakdown: [['=', 'Assignment, right to left: in <code>a = b = 5</code>, b gets 5, then a gets 5.'], ['+=', 'Add and store. Also works on Strings: <code>s += "!"</code>.'], ['hidden cast', '<code>byte b = 10; b += 5;</code> compiles because compound operators cast back to the variable’s type. <code>b = b + 5;</code> doesn’t.']],
  example: 'public class Assign {\n    public static void main(String[] args) {\n        int total = 100;\n        total += 50;\n        System.out.println(total);\n        total -= 30;\n        System.out.println(total);\n        total *= 2;\n        System.out.println(total);\n        total /= 4;\n        System.out.println(total);\n        total %= 7;\n        System.out.println(total);\n        int x = 3;\n        x *= 2 + 3;\n        System.out.println(x);\n    }\n}',
  lines: [['total += 50;', '100 + 50 = 150.'], ['total -= 30;', '120.'], ['total *= 2;', '240.'], ['total /= 4;', '60.'], ['total %= 7;', '60 % 7 = 4.'], ['x *= 2 + 3;', 'x = 3 * (2 + 3) = 15, not 3 * 2 + 3.']],
  output: '150\n120\n240\n60\n4\n15',
  practical: { text: 'A running sales total and a message built step by step:', code: 'double sales = 0;\nsales += 120.50;\nsales += 75.25;\nsales *= 0.95;        // 5% discount on everything\nString log = "Sales";\nlog += ": " + sales;\nSystem.out.println(log);' },
  mistakes: ['Writing <code>=+</code> instead of <code>+=</code>. <code>x =+ 5</code> sets x to +5!', 'Expanding <code>x *= a + b</code> as <code>x * a + b</code>.', 'Forgetting that += on a String joins text.'],
  guided: { task: 'Start with balance = 1000. Deposit 250, withdraw 400, add 2% interest using compound operators.', hints: ['balance += 250;', 'balance -= 400;', 'balance *= 1.02; (use a double)'] },
  independent: { task: 'Write <code>Points</code>: start at 10, triple it, add 7, then keep only the remainder after dividing by 6. Print the result (predict it first).', solution: 'public class Points {\n    public static void main(String[] args) {\n        int points = 10;\n        points *= 3;    // 30\n        points += 7;    // 37\n        points %= 6;    // 1\n        System.out.println(points);\n    }\n}' },
  quiz: [
    { q: 'int x = 4; x += 3 * 2; x is…', o: ['14', '10', '18', '24'], a: 1, why: 'Right side first: 3 * 2 = 6, then 4 + 6 = 10.' },
    { q: 'int y = 5; y =+ 2; y is…', o: ['7', '2', '5', 'Error'], a: 1, why: '=+ is just = followed by +2, so y becomes 2. A classic typo.' },
    { q: 'byte b = 10; Which compiles?', o: ['b = b + 1;', 'b += 1;', 'Both', 'Neither'], a: 1, why: 'b + 1 is int, so the plain assignment needs a cast. += includes a hidden cast.' }
  ],
  drill: { prompt: 'Write the compound assignment that adds 15 to total.', answer: 'total += 15;' },
  recap: ['= stores the right side into the left.', 'x op= y means x = x op (y).', 'Compound operators include a hidden cast.', 'Watch for the =+ typo.'],
  mastery: ['I can expand any compound assignment.', 'I can trace a variable through several compound operations.', 'I know why b += 1 compiles for a byte.']
},
'm3-l4': {
  objectives: ['Use the six relational operators', 'Compare numbers and chars', 'Avoid comparing Strings with =='],
  intro: '<p>Relational (comparison) operators compare two values and always produce a <strong>boolean</strong>:</p><ul><li><code>==</code> equal to</li><li><code>!=</code> not equal to</li><li><code>&gt;</code> greater than, <code>&lt;</code> less than</li><li><code>&gt;=</code> greater than or equal, <code>&lt;=</code> less than or equal</li></ul><p>chars compare by Unicode number, so <code>\'a\' &gt; \'A\'</code> is true (97 &gt; 65). For Strings, use <code>.equals()</code> (lesson 15 of Module 2).</p>',
  why: '<p>Every if statement and loop condition is built on comparisons: is the score passing, is stock low, has the user typed “exit”?</p>',
  syntax: 'a == b   a != b   a > b   a < b   a >= b   a <= b',
  breakdown: [['==', 'Two equal signs. One = assigns.'], ['>= and <=', 'The symbols go in this order; => is not valid.'], ['mixed types', '<code>5 == 5.0</code> is true because the int is promoted to double.']],
  example: 'public class Compare {\n    public static void main(String[] args) {\n        int score = 75;\n        System.out.println(score == 75);\n        System.out.println(score != 75);\n        System.out.println(score > 80);\n        System.out.println(score <= 75);\n        System.out.println(\'a\' > \'A\');\n        System.out.println(5 == 5.0);\n    }\n}',
  lines: [['score == 75', 'true.'], ['score != 75', 'false.'], ['score > 80', 'false.'], ['score <= 75', 'true: equal counts.'], ['\'a\' > \'A\'', '97 > 65: true.'], ['5 == 5.0', '5 becomes 5.0: true.']],
  output: 'true\nfalse\nfalse\ntrue\ntrue\ntrue',
  practical: { text: 'Comparisons feeding decisions, and the right way to compare text:', code: 'int stock = 4;\nboolean reorder = stock < 5;           // true\nString cmd = "exit";\nboolean quit = cmd.equals("exit");     // correct for Strings\nSystem.out.println(reorder + " " + quit);' },
  mistakes: ['<code>if (x = 5)</code> instead of <code>if (x == 5)</code>: compile error for ints.', 'Writing <code>=&gt;</code> or <code>=&lt;</code>.', 'Comparing Strings with ==.', 'Comparing doubles with == after calculations (0.1 + 0.2 == 0.3 is false).'],
  guided: { task: 'Given age = 17, print whether the person is a minor, an adult, and exactly 18.', hints: ['Minor: age < 18', 'Adult: age >= 18', 'Exactly 18: age == 18'] },
  independent: { task: 'Write <code>Budget</code> printing whether a price of 899.0 is within a budget of 1000.0, and whether it’s exactly 1000.0.', solution: 'public class Budget {\n    public static void main(String[] args) {\n        double price = 899.0, budget = 1000.0;\n        System.out.println("Within budget: " + (price <= budget));\n        System.out.println("Exactly budget: " + (price == budget));\n    }\n}' },
  quiz: [
    { q: 'What does 10 >= 10 return?', o: ['true', 'false', '10', 'Error'], a: 0, why: '>= includes equality.' },
    { q: 'Which is NOT a valid Java operator?', o: ['!=', '<=', '=>', '=='], a: 2, why: 'The correct form is >=. => doesn’t exist in Java.' },
    { q: '\'B\' < \'a\' is…', o: ['true', 'false', 'Error', '\'B\''], a: 0, why: 'B is 66 and a is 97, so 66 < 97 is true.' }
  ],
  drill: { prompt: 'Type the six relational operators separated by spaces in this order: equal, not equal, greater, less, greater-or-equal, less-or-equal.', answer: '== != > < >= <=' },
  recap: ['Six relational operators, all producing booleans.', '== compares, = assigns.', 'chars compare by Unicode number.', 'Strings: use equals, not ==.'],
  mastery: ['I can use every relational operator correctly.', 'I can predict char comparisons.', 'I never use == for String content.']
}
});

/* Module 3, lessons 5–8 */
Object.assign(window.LESSON_CONTENT, {
'm3-l5': {
  objectives: ['Combine conditions with &&, || and !', 'Use truth tables to predict results', 'Use short-circuiting to avoid errors'],
  intro: '<p>Logical operators combine booleans:</p><ul><li><code>&amp;&amp;</code> (AND): true only if <strong>both</strong> sides are true.</li><li><code>||</code> (OR): true if <strong>at least one</strong> side is true.</li><li><code>!</code> (NOT): flips true to false and false to true.</li></ul><p><strong>Short-circuit:</strong> <code>&amp;&amp;</code> stops if the left side is false (the answer must be false), and <code>||</code> stops if the left side is true. The right side is then never evaluated.</p>',
  why: '<p>Real conditions are rarely single checks: “score passes AND attendance is enough”, “user is admin OR owner”. Short-circuiting also protects you from crashes like dividing by zero.</p>',
  syntax: 'cond1 && cond2\ncond1 || cond2\n!cond',
  breakdown: [['&&', 'T&&T = T; any F gives F.'], ['||', 'F||F = F; any T gives T.'], ['!', '!true = false.'], ['& and |', 'Non-short-circuit versions on booleans: both sides always run. Rarely needed.']],
  example: 'public class Logic {\n    public static void main(String[] args) {\n        int grade = 82;\n        int absences = 6;\n        boolean passed = grade >= 75 && absences <= 5;\n        boolean honor = grade >= 90 || absences == 0;\n        System.out.println("Passed: " + passed);\n        System.out.println("Honor: " + honor);\n        System.out.println("Needs help: " + !passed);\n        int count = 0;\n        System.out.println(count != 0 && 10 / count > 1);\n    }\n}',
  lines: [['grade >= 75 && absences <= 5', 'true && false = false.'], ['grade >= 90 || absences == 0', 'false || false = false.'], ['!passed', 'Flips false to true.'], ['count != 0 && 10 / count > 1', 'Left side is false, so the division never runs. No crash.']],
  output: 'Passed: false\nHonor: false\nNeeds help: true\nfalse',
  practical: { text: 'Validating input ranges and choices:', code: 'int age = 20;\nboolean valid = age >= 0 && age <= 120;\nchar choice = \'Y\';\nboolean yes = choice == \'Y\' || choice == \'y\';\nSystem.out.println(valid + " " + yes);   // true true' },
  mistakes: ['Writing <code>0 &lt; x &lt; 10</code> as in math. Java needs <code>x &gt; 0 &amp;&amp; x &lt; 10</code>.', 'Using a single <code>&amp;</code> and losing short-circuit protection.', 'Mixing && and || without parentheses and misreading the order (&& runs first).'],
  guided: { task: 'A store gives a discount if the customer is a member OR spends at least 1000, AND the item isn’t already on sale. Write the boolean.', hints: ['Group the OR part in parentheses.', '(member || spent >= 1000) && !onSale'] },
  independent: { task: 'Write <code>Leap</code> that checks whether a year is a leap year: divisible by 4 and not by 100, or divisible by 400. Test with 2024 and 1900.', solution: 'public class Leap {\n    public static void main(String[] args) {\n        int y1 = 2024, y2 = 1900;\n        System.out.println((y1 % 4 == 0 && y1 % 100 != 0) || y1 % 400 == 0);  // true\n        System.out.println((y2 % 4 == 0 && y2 % 100 != 0) || y2 % 400 == 0);  // false\n    }\n}' },
  quiz: [
    { q: 'true || false && false evaluates to…', o: ['true', 'false', 'Error', 'null'], a: 0, why: '&& runs first: false && false = false, then true || false = true.' },
    { q: 'In a && b, when is b NOT evaluated?', o: ['When a is true', 'When a is false', 'Always evaluated', 'Never evaluated'], a: 1, why: 'If a is false, the result is already false, so Java skips b.' },
    { q: 'How do you write “x is between 1 and 10 inclusive”?', o: ['1 <= x <= 10', 'x >= 1 && x <= 10', 'x >= 1 || x <= 10', 'x between 1, 10'], a: 1, why: 'Both conditions must be true, so &&. The math form doesn’t compile.' }
  ],
  drill: { prompt: 'Write the expression that is true when age is at least 18 AND hasId is true.', answer: 'age >= 18 && hasId' },
  recap: ['&& needs both true; || needs one true; ! flips.', '&& runs before ||.', 'Short-circuit skips the right side when the answer is known.', 'Ranges need two comparisons joined by &&.'],
  mastery: ['I can predict any && / || / ! result.', 'I use short-circuiting to avoid crashes.', 'I can write range checks correctly.']
},
'm3-l6': {
  objectives: ['List Java’s unary operators', 'Use unary minus and plus', 'Use ! and know what ~ does'],
  intro: '<p><strong>Unary operators</strong> work on a single operand:</p><ul><li><code>+x</code>: unary plus (mostly does nothing, but promotes byte/short/char to int).</li><li><code>-x</code>: negation.</li><li><code>++x</code>, <code>x++</code>, <code>--x</code>, <code>x--</code>: increment and decrement (next lesson).</li><li><code>!b</code>: logical NOT on booleans.</li><li><code>~x</code>: bitwise complement on integers; flips every bit, so <code>~x</code> equals <code>-x - 1</code>.</li></ul>',
  why: '<p>Unary operators show up in loop counters, sign changes and conditions. Exam questions like <code>-(-5)</code> or <code>~5</code> test whether you know exactly what each does.</p>',
  syntax: '-x     +x     !flag     ~n     ++x     x--',
  breakdown: [['-x', 'Changes the sign. The variable itself isn’t changed unless you assign.'], ['!flag', 'Only for booleans.'], ['~n', 'Only for integer types. ~5 is -6.'], ['promotion', '<code>-b</code> where b is a byte produces an int.']],
  example: 'public class Unary {\n    public static void main(String[] args) {\n        int x = 8;\n        System.out.println(-x);\n        System.out.println(-(-x));\n        System.out.println(x);\n        boolean open = false;\n        System.out.println(!open);\n        System.out.println(~5);\n        char c = \'A\';\n        System.out.println(+c);\n    }\n}',
  lines: [['-x', 'Prints -8; x itself is still 8.'], ['-(-x)', 'Negating twice gives 8.'], ['!open', 'true.'], ['~5', 'Flips all bits: -6.'], ['+c', 'Unary plus promotes char to int: 65.']],
  output: '-8\n8\n8\ntrue\n-6\n65',
  practical: { text: 'Turning a refund into a negative amount, and toggling a setting:', code: 'double refund = 150.0;\ndouble entry = -refund;          // -150.0 in the ledger\nboolean darkMode = true;\ndarkMode = !darkMode;            // toggle: now false\nSystem.out.println(entry + " " + darkMode);' },
  mistakes: ['Expecting <code>-x</code> to change x. It only produces a value; use <code>x = -x;</code>.', 'Using ! on a number: <code>!5</code> is an error.', 'Confusing ~ (bitwise, integers) with ! (logical, booleans).'],
  guided: { task: 'Toggle a boolean three times with <code>flag = !flag;</code> and print after each step.', hints: ['Start with false.', 'Results alternate: true, false, true.'] },
  independent: { task: 'Write <code>Signs</code> printing -x, ~x and -x - 1 for x = 12, and confirm two of them are equal.', solution: 'public class Signs {\n    public static void main(String[] args) {\n        int x = 12;\n        System.out.println(-x);      // -12\n        System.out.println(~x);      // -13\n        System.out.println(-x - 1);  // -13\n    }\n}' },
  quiz: [
    { q: 'int a = 4; System.out.println(-a); System.out.println(a); prints…', o: ['-4 then -4', '-4 then 4', '4 then -4', 'Error'], a: 1, why: 'Unary minus produces a new value; a keeps its value.' },
    { q: 'What is ~0?', o: ['0', '1', '-1', 'Error'], a: 2, why: '~x equals -x - 1, so ~0 is -1.' },
    { q: 'Which is invalid?', o: ['!true', '-7', '!7', '~7'], a: 2, why: '! only works on booleans.' }
  ],
  drill: { prompt: 'Write the statement that flips the boolean variable visible.', answer: 'visible = !visible;' },
  recap: ['Unary = one operand: + - ++ -- ! ~.', 'Negation doesn’t change the variable unless assigned.', '! is for booleans; ~ is for integers.', '~x equals -x - 1.'],
  mastery: ['I can name every unary operator.', 'I can predict -, ! and ~ results.', 'I can toggle a boolean.']
},
'm3-l7': {
  objectives: ['Use ++ and -- in prefix and postfix form', 'Predict the value used in an expression', 'Avoid confusing increment code'],
  intro: '<p><code>++</code> adds 1 and <code>--</code> subtracts 1. Where you put them matters <strong>when the result is used in an expression</strong>:</p><ul><li><strong>Prefix</strong> <code>++x</code>: change first, then use the new value.</li><li><strong>Postfix</strong> <code>x++</code>: use the old value first, then change.</li></ul><p>On a line by itself, <code>x++;</code> and <code>++x;</code> do the same thing.</p>',
  why: '<p>Every for loop uses <code>i++</code>. Prefix vs postfix is one of the most common “predict the output” exam questions.</p>',
  syntax: '++x;   // pre-increment\nx++;   // post-increment\n--x;   // pre-decrement\nx--;   // post-decrement',
  breakdown: [['int b = a++;', 'b gets a’s old value; then a goes up.'], ['int c = ++a;', 'a goes up; then c gets the new value.'], ['x = x++;', 'A trap: x stays the same, because the old value is assigned back.']],
  example: 'public class IncDec {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = a++;\n        System.out.println("a=" + a + " b=" + b);\n        int c = ++a;\n        System.out.println("a=" + a + " c=" + c);\n        int d = a--;\n        System.out.println("a=" + a + " d=" + d);\n        int i = 1;\n        int r = i++ + ++i;\n        System.out.println("i=" + i + " r=" + r);\n    }\n}',
  lines: [['int b = a++;', 'b = 5, then a = 6.'], ['int c = ++a;', 'a = 7, then c = 7.'], ['int d = a--;', 'd = 7, then a = 6.'], ['i++ + ++i', 'Left: uses 1, i becomes 2. Right: i becomes 3, uses 3. r = 1 + 3 = 4.']],
  output: 'a=6 b=5\na=7 c=7\na=6 d=7\ni=3 r=4',
  practical: { text: 'Counting items and stepping through a countdown:', code: 'int customers = 0;\ncustomers++;            // first customer\ncustomers++;            // second\nint seconds = 3;\nSystem.out.println(seconds--);   // prints 3, then seconds is 2\nSystem.out.println(seconds--);   // prints 2\nSystem.out.println(seconds);     // 1' },
  mistakes: ['Thinking <code>b = a++</code> gives b the new value.', 'Writing <code>x = x++;</code> to increment x. It doesn’t change x.', 'Putting several ++ on the same variable in one expression. It’s legal but hard to read.'],
  guided: { task: 'Predict, then run: <code>int n = 10; System.out.println(n++); System.out.println(++n); System.out.println(n);</code>', hints: ['First line prints the old value.', 'Second line increments before printing.'] },
  independent: { task: 'Write <code>Trace</code>: int x = 3; int y = x-- + 5; int z = --x * 2. Print x, y and z (predict first).', solution: 'public class Trace {\n    public static void main(String[] args) {\n        int x = 3;\n        int y = x-- + 5;   // 3 + 5 = 8, x = 2\n        int z = --x * 2;   // x = 1, z = 2\n        System.out.println(x + " " + y + " " + z);   // 1 8 2\n    }\n}' },
  quiz: [
    { q: 'int a = 2; int b = a++; What are a and b?', o: ['a=3, b=3', 'a=3, b=2', 'a=2, b=3', 'a=2, b=2'], a: 1, why: 'Postfix: b gets the old value 2, then a becomes 3.' },
    { q: 'int x = 5; x = x++; x is…', o: ['5', '6', '4', 'Error'], a: 0, why: 'x++ evaluates to 5, x becomes 6, then the assignment puts 5 back.' },
    { q: 'int k = 4; System.out.println(--k); prints…', o: ['4', '3', '5', '-4'], a: 1, why: 'Prefix decrement changes first, then prints 3.' }
  ],
  drill: { prompt: 'Write one statement that declares int y holding x’s current value, then increases x by 1.', answer: 'int y = x++;' },
  recap: ['++ adds 1, -- subtracts 1.', 'Prefix: change, then use.', 'Postfix: use, then change.', 'x = x++ leaves x unchanged.'],
  mastery: ['I can predict prefix and postfix results.', 'I can trace expressions with several increments.', 'I avoid confusing increment code.']
},
'm3-l8': {
  objectives: ['Write the ternary operator', 'Replace simple if-else assignments with it', 'Know when not to use it'],
  intro: '<p>The <strong>ternary operator</strong> picks one of two values based on a condition:</p><p><code>condition ? valueIfTrue : valueIfFalse</code></p><p>It’s an <strong>expression</strong>: it produces a value, so it must be used, for example stored in a variable or printed. Both values must be of compatible types.</p>',
  why: '<p>It turns a four-line if-else into one readable line for simple choices like “PASSED”/“FAILED” or singular/plural words.</p>',
  syntax: 'type result = condition ? valueIfTrue : valueIfFalse;',
  breakdown: [['condition', 'Any boolean expression.'], ['?', 'Separates the condition from the choices.'], [':', 'Separates the true value from the false value.'], ['nesting', 'A ternary can sit inside another, but more than one level gets hard to read.']],
  example: 'public class Ternary {\n    public static void main(String[] args) {\n        int score = 68;\n        String result = score >= 75 ? "PASSED" : "FAILED";\n        System.out.println(result);\n        int a = 14, b = 9;\n        int max = a > b ? a : b;\n        System.out.println("Max: " + max);\n        int items = 1;\n        System.out.println(items + (items == 1 ? " item" : " items"));\n    }\n}',
  lines: [['score >= 75 ? "PASSED" : "FAILED"', '68 isn’t ≥ 75, so "FAILED".'], ['a > b ? a : b', 'Picks the larger number: 14.'], ['items == 1 ? " item" : " items"', 'Chooses the right word. Parentheses keep it separate from the String joining.']],
  output: 'FAILED\nMax: 14\n1 item',
  practical: { text: 'Choosing a shipping fee and a nested grade label:', code: 'double total = 850.0;\ndouble shipping = total >= 1000 ? 0 : 60;\nint grade = 91;\nString label = grade >= 90 ? "Excellent" : grade >= 75 ? "Passed" : "Failed";\nSystem.out.println(shipping + " " + label);   // 60.0 Excellent' },
  mistakes: ['Using it as a statement on its own: <code>x &gt; 0 ? print… : print…;</code> doesn’t compile.', 'Mixing incompatible types: <code>String s = ok ? "yes" : 0;</code>', 'Forgetting parentheses when joining with Strings.', 'Nesting too deeply; use if-else instead.'],
  guided: { task: 'Rewrite this with a ternary: <code>if (n % 2 == 0) parity = "even"; else parity = "odd";</code>', hints: ['String parity = condition ? … : …;', 'The condition is n % 2 == 0.'] },
  independent: { task: 'Write <code>Smaller</code> that prints the smaller of 37 and 52 using a ternary, then labels a temperature of 33 as “Hot” if above 30 or “Normal”.', solution: 'public class Smaller {\n    public static void main(String[] args) {\n        int x = 37, y = 52;\n        int min = x < y ? x : y;\n        System.out.println("Min: " + min);\n        int temp = 33;\n        System.out.println(temp > 30 ? "Hot" : "Normal");\n    }\n}' },
  quiz: [
    { q: 'int n = 0; String s = n > 0 ? "pos" : "not pos"; s is…', o: ['pos', 'not pos', '0', 'Error'], a: 1, why: '0 > 0 is false, so the value after : is chosen.' },
    { q: 'Which compiles?', o: ['String s = true ? "a" : 1;', 'int x = false ? 1 : 2;', 'x > 1 ? a() : b();', 'int y = 3 > 2 ? "big" : 0;'], a: 1, why: 'Both choices are ints and the result is stored. The others mix types or use the ternary as a statement.' },
    { q: 'What does 5 > 3 ? 5 > 4 ? "A" : "B" : "C" give?', o: ['A', 'B', 'C', 'Error'], a: 0, why: '5 > 3 is true, so check 5 > 4, also true, giving "A".' }
  ],
  drill: { prompt: 'Write a declaration that stores the larger of a and b into int max using a ternary.', answer: 'int max = a > b ? a : b;' },
  recap: ['condition ? ifTrue : ifFalse.', 'It produces a value, so use it.', 'Both choices need compatible types.', 'Great for simple choices; use if-else for complex ones.'],
  mastery: ['I can write ternaries from memory.', 'I can convert simple if-else to a ternary.', 'I know when a ternary hurts readability.']
}

,'m3-l9': {
  objectives: ['Recognize Java bitwise operators &, |, ^, ~, <<, >> and >>>', 'Evaluate bitwise expressions using binary representations', 'Distinguish bitwise operators from logical operators'],
  intro: '<p>Bitwise operators work on the individual bits (0s and 1s) inside an integer. Java converts an integer to its binary representation conceptually, performs the operation bit by bit, and returns an integer result.</p><p>The main operators are <code>&amp;</code> AND, <code>|</code> OR, <code>^</code> XOR, <code>~</code> complement, <code>&lt;&lt;</code> left shift, <code>&gt;&gt;</code> signed right shift, and <code>&gt;&gt;&gt;</code> unsigned right shift.</p><p>These are different from <code>&amp;&amp;</code> and <code>||</code>, which work with boolean conditions.</p>',
  why: '<p>Bitwise operations are useful when working with flags, permissions, compact data, low-level formats, and performance-sensitive algorithms. You do not need to use them in every beginner program, but you should be able to read and predict them.</p>',
  syntax: 'int and = a & b;\nint or = a | b;\nint xor = a ^ b;\nint left = a << 1;\nint right = a >> 1;',
  breakdown: [['&', 'Bitwise AND: result bit is 1 only when both input bits are 1.'], ['|', 'Bitwise OR: result bit is 1 when at least one input bit is 1.'], ['^', 'Bitwise XOR: result bit is 1 when the input bits are different.'], ['~', 'Bitwise complement: flips every bit. For int x, ~x equals -x - 1.'], ['<<', 'Shifts bits left; low-order positions are filled with zero.'], ['>>', 'Signed right shift; preserves the sign bit.'], ['>>>', 'Unsigned right shift; fills left positions with zero.']],
  example: 'public class BitwiseDemo {\n    public static void main(String[] args) {\n        int a = 6;  // binary 0110\n        int b = 3;  // binary 0011\n        System.out.println(a & b);\n        System.out.println(a | b);\n        System.out.println(a ^ b);\n        System.out.println(a << 1);\n        System.out.println(a >> 1);\n    }\n}',
  lines: [['a & b', '0110 AND 0011 is 0010, which is 2.'], ['a | b', '0110 OR 0011 is 0111, which is 7.'], ['a ^ b', '0110 XOR 0011 is 0101, which is 5.'], ['a << 1', 'Shift 0110 left once: 1100, which is 12.'], ['a >> 1', 'Shift 0110 right once: 0011, which is 3.']],
  output: '2\n7\n5\n12\n3',
  practical: { text: 'A permission flag can store several yes/no settings in one integer. Each bit represents one permission:', code: 'final int READ = 1;    // 0001\nfinal int WRITE = 2;   // 0010\nfinal int DELETE = 4;  // 0100\nint permissions = READ | WRITE;\nboolean canWrite = (permissions & WRITE) != 0;\nSystem.out.println(canWrite); // true' },
  mistakes: ['Using & when you intended the boolean short-circuit operator &&.', 'Forgetting that bitwise operators on int values produce an int, not a boolean.', 'Assuming >> and >>> behave identically for negative values.', 'Trying to use bitwise operators with boolean values; Java boolean uses &, | and ^ in a separate boolean context, but shifts and ~ require integral types.'],
  guided: { task: 'Given int x = 10 (binary 1010) and int y = 12 (binary 1100), predict x & y and x ^ y.', hints: ['Compare each binary position from right to left.', 'AND is 1 only for 1/1. XOR is 1 when the bits differ.', '1010 & 1100 = 1000 (8); 1010 ^ 1100 = 0110 (6).'] },
  independent: { task: 'Write a Java class that declares int value = 9 and prints value << 2 and value >> 1. Add comments showing the decimal results.', solution: 'public class ShiftPractice {\n    public static void main(String[] args) {\n        int value = 9;\n        System.out.println(value << 2); // 36\n        System.out.println(value >> 1); // 4\n    }\n}' },
  quiz: [
    { q: 'What is 6 & 3?', o: ['1', '2', '5', '7'], a: 1, why: '0110 AND 0011 gives 0010, which is 2.' },
    { q: 'Which operator performs bitwise exclusive OR?', o: ['&', '|', '^', '&&'], a: 2, why: '^ produces 1 when the two bits differ.' },
    { q: 'What is 5 << 1?', o: ['2', '5', '10', '20'], a: 2, why: 'A left shift by one doubles 5 here, producing 10.' }
  ],
  drill: { prompt: 'Write the Java bitwise XOR operator, followed by the left-shift operator.', answer: '^ <<' },
  recap: ['Bitwise operators manipulate integer bits.', '& = AND, | = OR, ^ = XOR, ~ = complement.', '<< shifts left, >> signed-shifts right, >>> unsigned-shifts right.', 'Do not confuse bitwise & and | with logical && and ||.'],
  mastery: ['I can explain AND, OR and XOR using binary digits.', 'I can predict simple left and right shifts.', 'I can distinguish bitwise operators from logical operators.']
},
'm3-l10': {
  objectives: ['Use Java operator precedence to group mixed expressions', 'Apply parentheses to make expressions clear', 'Predict expressions involving arithmetic, relational and logical operators'],
  intro: '<p>Operator precedence determines which operator is evaluated first when an expression contains different operator types. For example, multiplication has higher precedence than addition, so <code>2 + 3 * 4</code> is evaluated as <code>2 + (3 * 4)</code>.</p><p>Parentheses have the highest priority for grouping. Use them whenever they make your intention clearer.</p>',
  why: '<p>Precedence is essential for code reading and output-prediction questions. A missing pair of parentheses can change a calculation or a condition even when every operator is individually correct.</p>',
  syntax: 'int result = 2 + 3 * 4;       // 14\nint grouped = (2 + 3) * 4; // 20\nboolean check = a > 5 && b < 10;',
  breakdown: [['Parentheses', 'Expressions inside parentheses are evaluated first. Nested parentheses are handled from the innermost group outward.'], ['Multiplicative', '<code>*</code>, <code>/</code> and <code>%</code> have higher precedence than <code>+</code> and <code>-</code>.'], ['Relational and equality', 'Comparisons such as <code>&lt;</code>, <code>&gt;=</code>, <code>==</code> and <code>!=</code> are evaluated before logical AND and OR.'], ['Logical', '<code>!</code> has higher precedence than <code>&amp;&amp;</code>, which has higher precedence than <code>||</code>.'], ['High-to-low order', 'After parentheses and postfix expressions, Java precedence descends through unary (++ -- + - ~ !), multiplicative (* / %), additive (+ -), shifts (<< >> >>>), relational (< <= > >= instanceof), equality (== !=), bitwise AND (&), XOR (^), OR (|), logical AND (&&), logical OR (||), conditional (?:), then assignment (= and compound assignments).']],
  example: 'public class PrecedenceDemo {\n    public static void main(String[] args) {\n        int a = 2 + 3 * 4;\n        int b = (2 + 3) * 4;\n        int c = 20 / 5 * 2;\n        boolean d = 5 > 3 && 8 < 10;\n        System.out.println(a);\n        System.out.println(b);\n        System.out.println(c);\n        System.out.println(d);\n    }\n}',
  lines: [['2 + 3 * 4', 'Multiplication first: 3 * 4 = 12, then 2 + 12 = 14.'], ['(2 + 3) * 4', 'Parentheses first: 5 * 4 = 20.'], ['20 / 5 * 2', 'Division and multiplication have equal precedence, so associativity decides: (20 / 5) * 2 = 8.'], ['5 > 3 && 8 < 10', 'Both relational comparisons happen before logical AND: true && true = true.']],
  output: '14\n20\n8\ntrue',
  practical: { text: 'A discount condition should be grouped so that the business rule is obvious:', code: 'double total = 120.0;\nboolean eligible = total >= 100.0 && total < 500.0;\n// Parentheses make the intended comparison groups visible.\nboolean memberOffer = (total >= 100.0) && (total < 500.0);' },
  mistakes: ['Assuming addition always happens before multiplication because it appears first.', 'Thinking parentheses are unnecessary in long boolean conditions.', 'Confusing precedence (which operator first) with associativity (direction when precedence is equal).'],
  guided: { task: 'Evaluate 10 - 2 * 3 + 4. Show the multiplication step first, then finish the addition and subtraction.', hints: ['Multiply 2 * 3 before + or -.', 'The expression becomes 10 - 6 + 4.', 'Addition and subtraction share precedence and associate left to right: (10 - 6) + 4 = 8.'] },
  independent: { task: 'Write a Java program that prints the results of 4 + 6 * 2, (4 + 6) * 2, and 30 / 3 + 2 * 4.', solution: 'public class PrecedencePractice {\n    public static void main(String[] args) {\n        System.out.println(4 + 6 * 2);       // 16\n        System.out.println((4 + 6) * 2);     // 20\n        System.out.println(30 / 3 + 2 * 4); // 18\n    }\n}' },
  quiz: [
    { q: 'What is the value of 3 + 4 * 2?', o: ['14', '11', '20', '24'], a: 1, why: 'Multiplication is evaluated first: 3 + 8 = 11.' },
    { q: 'Which has higher precedence?', o: ['+', '*', 'Both are equal', 'It depends on variable names'], a: 1, why: 'Multiplication has higher precedence than addition.' },
    { q: 'What is the value of (8 - 3) * 2?', o: ['2', '10', '13', '16'], a: 1, why: 'Parentheses first: 5 * 2 = 10.' }
  ],
  drill: { prompt: 'Complete the rule: multiplication, division and remainder have ______ precedence than addition and subtraction.', answer: 'higher' },
  recap: ['Precedence decides which operator group is evaluated first.', 'Parentheses can override the normal precedence order.', '*, / and % are evaluated before + and -.', 'Precedence is different from associativity.'],
  mastery: ['I can evaluate expressions with mixed arithmetic operators.', 'I know how parentheses change grouping.', 'I can distinguish precedence from associativity.']
},
'm3-l11': {
  objectives: ['Explain operator associativity', 'Apply left-to-right associativity to arithmetic operators', 'Apply right-to-left associativity to assignment operators'],
  intro: '<p>Associativity decides the direction of grouping when operators have the same precedence. Many Java binary operators associate from left to right. Assignment operators associate from right to left.</p><p>For example, <code>20 / 5 * 2</code> groups as <code>(20 / 5) * 2</code>. But <code>a = b = 7</code> groups as <code>a = (b = 7)</code>.</p>',
  why: '<p>After you know precedence, associativity helps you finish evaluating expressions correctly. It is especially important for chained division, subtraction, and assignment.</p>',
  syntax: 'int result = 20 / 5 * 2; // (20 / 5) * 2\na = b = 7;              // a = (b = 7)',
  breakdown: [['Left to right', 'For equal-precedence left-associative operators, group from the left. Subtraction: <code>10 - 3 - 2</code> is <code>(10 - 3) - 2</code>.'], ['Right to left', 'Unary operators group from the right, and both the conditional operator and assignment operators associate right to left. For assignment, <code>x = y = 4</code> assigns 4 to y, then assigns that value to x. A nested conditional such as <code>a ? b : c ? d : e</code> groups as <code>a ? b : (c ? d : e)</code>.'], ['Important distinction', 'Associativity describes grouping, not necessarily the order in which every operand expression is evaluated. Avoid relying on complicated side effects in one expression.']],
  example: 'public class AssociativityDemo {\n    public static void main(String[] args) {\n        int a = 20 / 5 * 2;\n        int b = 10 - 3 - 2;\n        int x, y;\n        x = y = 7;\n        System.out.println(a);\n        System.out.println(b);\n        System.out.println(x);\n        System.out.println(y);\n    }\n}',
  lines: [['20 / 5 * 2', 'Same precedence, left to right: 4 * 2 = 8.'], ['10 - 3 - 2', 'Same precedence, left to right: 7 - 2 = 5.'], ['x = y = 7', 'Assignment groups right to left: y becomes 7, then x receives 7.']],
  output: '8\n5\n7\n7',
  practical: { text: 'Chained assignment can initialize variables to the same value, although separate assignments may be easier for beginners to read:', code: 'int first, second, third;\nfirst = second = third = 0;\nSystem.out.println(first + second + third); // 0' },
  mistakes: ['Evaluating subtraction or division from right to left.', 'Assuming every Java operator associates left to right; assignment is a common right-to-left exception.', 'Mixing up precedence and associativity. Precedence compares different operator groups; associativity groups operators of equal precedence.'],
  guided: { task: 'Evaluate 24 / 3 * 2 and 15 - 4 - 3. Add parentheses to show the correct grouping.', hints: ['Both pairs contain operators with equal precedence.', 'These arithmetic operators associate left to right.', 'Write (24 / 3) * 2 = 16 and (15 - 4) - 3 = 8.'] },
  independent: { task: 'Write a Java program that evaluates 100 / 10 / 2, 20 - 5 - 3, and assigns 9 to three int variables using chained assignment.', solution: 'public class AssociativityPractice {\n    public static void main(String[] args) {\n        System.out.println(100 / 10 / 2); // 5\n        System.out.println(20 - 5 - 3);   // 12\n        int a, b, c;\n        a = b = c = 9;\n        System.out.println(a + "," + b + "," + c);\n    }\n}' },
  quiz: [
    { q: 'How is 18 / 3 * 2 grouped?', o: ['18 / (3 * 2)', '(18 / 3) * 2', '18 / 3 + 2', 'It is invalid'], a: 1, why: 'Multiplication and division have equal precedence and associate left to right.' },
    { q: 'Which direction do assignment operators associate?', o: ['Left to right', 'Right to left', 'Top to bottom', 'No associativity'], a: 1, why: 'Assignment groups from right to left: a = (b = value).'},
    { q: 'What is 20 - 5 - 3?', o: ['18', '12', '8', '22'], a: 1, why: '(20 - 5) - 3 = 15 - 3 = 12.' }
  ],
  drill: { prompt: 'Write the grouping direction for Java assignment operators.', answer: 'right to left' },
  recap: ['Associativity groups operators that have equal precedence.', 'Most arithmetic binary operators associate left to right.', 'Assignment operators associate right to left.', 'Use parentheses to make grouping obvious.'],
  mastery: ['I can group chained subtraction and division correctly.', 'I know assignment associates right to left.', 'I can explain the difference between precedence and associativity.']
}
});

/* Module-wide assessment bank: 5 beginner, 5 intermediate and 3 advanced tasks. */
window.MODULE_PRACTICE = window.MODULE_PRACTICE || {};
window.MODULE_PRACTICE[3] = {
  exercises: [
    { level: 'Beginner', title: 'Basic arithmetic', task: 'Declare int apples = 17 and int baskets = 5. Print the total after adding 3 apples, then print the remainder when the updated total is divided by baskets.', hint: 'Use + to update the total and % to find the remainder.', solution: 'int apples = 17;\nint baskets = 5;\napples += 3;\nSystem.out.println(apples);\nSystem.out.println(apples % baskets);' },
    { level: 'Beginner', title: 'Even or odd', task: 'Declare an int named number. Use the remainder operator and a relational operator to print whether it is even.', hint: 'An even integer has no remainder when divided by 2.', solution: 'int number = 24;\nSystem.out.println(number % 2 == 0);' },
    { level: 'Beginner', title: 'Compare two values', task: 'Declare two int variables and print whether the first is greater than, equal to, and not equal to the second.', hint: 'Use >, == and !=. Each expression produces a boolean.', solution: 'int first = 8, second = 5;\nSystem.out.println(first > second);\nSystem.out.println(first == second);\nSystem.out.println(first != second);' },
    { level: 'Beginner', title: 'Compound assignment', task: 'Start with int score = 10. Add 5, multiply by 2, then subtract 4 using compound assignment operators. Print the final score.', hint: 'Use +=, *= and -= in that order.', solution: 'int score = 10;\nscore += 5;\nscore *= 2;\nscore -= 4;\nSystem.out.println(score); // 26' },
    { level: 'Beginner', title: 'Choose with ternary', task: 'Use the ternary operator to store the smaller of two int values in a variable named minimum.', hint: 'The condition can be a < b.', solution: 'int a = 12, b = 9;\nint minimum = a < b ? a : b;\nSystem.out.println(minimum);' },
    { level: 'Intermediate', title: 'Checkout calculation', task: 'Calculate subtotal from quantity and unitPrice. Apply a 10% discount only when subtotal is at least 500. Use a relational operator and ternary expression to calculate the final total.', hint: 'The discount amount is subtotal * 0.10.', solution: 'int quantity = 6;\ndouble unitPrice = 100.0;\ndouble subtotal = quantity * unitPrice;\ndouble total = subtotal >= 500 ? subtotal - subtotal * 0.10 : subtotal;\nSystem.out.println(total);' },
    { level: 'Intermediate', title: 'Validate a range', task: 'Write a boolean expression that is true only when age is at least 18 and less than 60. Then extend it so the person must also have a validID boolean set to true.', hint: 'Combine comparisons with &&.', solution: 'boolean eligible = age >= 18 && age < 60;\nboolean allowed = eligible && validID;' },
    { level: 'Intermediate', title: 'Prefix and postfix', task: 'With int count = 4, print count++ and then ++count. Explain the value printed by each statement in a comment.', hint: 'Postfix uses the old value; prefix increments before the value is used.', solution: 'int count = 4;\nSystem.out.println(count++); // 4; count becomes 5\nSystem.out.println(++count); // count becomes 6, prints 6' },
    { level: 'Intermediate', title: 'Expression evaluation', task: 'Without changing the expression, calculate and print the result of 8 + 12 / 3 * 2 - 1. Add a comment showing the order of operations.', hint: 'Division and multiplication have equal precedence and group left to right.', solution: 'int result = 8 + 12 / 3 * 2 - 1; // 8 + 4 * 2 - 1 = 15\nSystem.out.println(result);' },
    { level: 'Intermediate', title: 'Bit flags', task: 'Create READ = 1, WRITE = 2 and EXECUTE = 4 constants. Combine READ and EXECUTE using bitwise OR, then test whether EXECUTE is enabled using bitwise AND.', hint: 'A flag is enabled when (flags & FLAG) != 0.', solution: 'final int READ = 1, WRITE = 2, EXECUTE = 4;\nint flags = READ | EXECUTE;\nboolean canExecute = (flags & EXECUTE) != 0;\nSystem.out.println(canExecute);' },
    { level: 'Advanced', title: 'Analyze a compound expression', task: 'Given int a = 7, b = 3, c = 2, write the expression result = a++ * b + --c * 4. Predict the result and final values of a and c. Include a comment explaining the evaluation.', hint: 'Multiplication is before addition. a++ uses 7 then increments; --c decrements c before use.', solution: 'int a = 7, b = 3, c = 2;\nint result = a++ * b + --c * 4; // 7 * 3 + 1 * 4 = 25\n// Afterwards: a = 8, c = 1, result = 25' },
    { level: 'Advanced', title: 'Permission system', task: 'Build a bitwise permission check with READ, WRITE and ADMIN flags. Give a user READ and ADMIN. Print whether the user has WRITE and whether the user has ADMIN.', hint: 'Use (permissions & FLAG) != 0 for each check.', solution: 'final int READ = 1, WRITE = 2, ADMIN = 4;\nint permissions = READ | ADMIN;\nSystem.out.println((permissions & WRITE) != 0); // false\nSystem.out.println((permissions & ADMIN) != 0); // true' },
    { level: 'Advanced', title: 'Rewrite for clarity', task: 'Rewrite this condition with parentheses so its intent is explicit: score >= 50 && attendance >= 80 || hasTeacherApproval. Explain which condition allows a student to pass.', hint: '&& has higher precedence than ||. Approval alone makes the full expression true.', solution: 'boolean passed = (score >= 50 && attendance >= 80) || hasTeacherApproval;\n// Pass when both score and attendance requirements are met, OR approval is true.' }
  ],
  quiz: [
    { q: 'What is 19 % 5?', o: ['3', '4', '5', '3.8'], a: 1, why: '19 = 3 × 5 + 4, so the remainder is 4.' },
    { q: 'What is the value of 9 / 2 when both operands are int?', o: ['4.5', '4', '5', '4.0'], a: 1, why: 'Integer division truncates the fractional part.' },
    { q: 'Which operator means “not equal to”?', o: ['=', '==', '!=', '!'], a: 2, why: '!= compares two values for inequality.' },
    { q: 'What does total += 8 mean?', o: ['total = 8', 'total = total + 8', 'total = total * 8', 'total == 8'], a: 1, why: 'Compound addition adds 8 to the current value and stores it.' },
    { q: 'What is the result of !false?', o: ['false', 'true', '0', '1'], a: 1, why: 'Logical NOT reverses a boolean value.' },
    { q: 'What does int x = 5; System.out.println(x++); print?', o: ['4', '5', '6', 'Compile error'], a: 1, why: 'Postfix increment evaluates to the old value, 5, then increments x.' },
    { q: 'Which operator is the conditional ternary operator?', o: ['::', '??', '?:', '=>'], a: 2, why: 'Java ternary syntax is condition ? valueIfTrue : valueIfFalse.' },
    { q: 'What is 6 | 3?', o: ['2', '3', '5', '7'], a: 3, why: '0110 OR 0011 gives 0111, which is 7.' },
    { q: 'What is 2 + 3 * 4?', o: ['20', '14', '24', '11'], a: 1, why: 'Multiplication has higher precedence: 2 + 12 = 14.' },
    { q: 'How does a = b = 6 associate?', o: ['(a = b) = 6', 'a = (b = 6)', 'a == b == 6', 'It is invalid'], a: 1, why: 'Assignment operators associate right to left.' }
  ],
  drills: [
    { prompt: 'Write the Java operator for remainder.', answer: '%' },
    { prompt: 'Write the equality comparison operator (not assignment).', answer: '==' },
    { prompt: 'Write the logical AND operator that short-circuits.', answer: '&&' },
    { prompt: 'Write the ternary operator symbols in order.', answer: '?:' },
    { prompt: 'Write the compound assignment operator for multiplication.', answer: '*=' }
  ]
};
