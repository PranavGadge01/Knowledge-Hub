import type { Assignment, InterviewQuestion, OutputChallenge, Question } from '../../../types'

// The prompts and quiz choices follow PDF pages 128–135. The answers and explanations were reconstructed.
export const interview: InterviewQuestion[] = [
  {
    id: 'static-typing', sectionAnchor: 'section-2-1',
    question: 'Why is Java called statically typed?',
    answer: 'Every variable and expression has a type known at compile time. For example, once age has type int, assigning "twenty" to it is a compile-time error. An object’s runtime class may be more specific than the declared type of its reference.',
  },
  {
    id: 'primitive-count', sectionAnchor: 'section-2-2',
    question: 'How many primitive data types does Java provide?',
    answer: 'Eight. The integral types are byte, short, int, long, and char. The floating-point types are float and double. The remaining primitive type is boolean.',
  },
  {
    id: 'boolean-size', sectionAnchor: 'section-2-2',
    question: 'What is the size of boolean in Java?',
    answer: 'The Java language specifies the two values false and true. Its specification leaves the storage size of a boolean to the implementation. The layout of a boolean field can differ from the representation of a local value or an array element.',
  },
  {
    id: 'signed-byte-range', sectionAnchor: 'section-2-2',
    question: 'Why is the byte range -128 to 127?',
    answer: 'A signed byte uses eight-bit two’s complement. Its high bit has weight -128 and the other seven bits have weights that sum to 127. Thus 10000000 is -128, 01111111 is 127, and 00000000 is zero.',
  },
  {
    id: 'local-initialization', sectionAnchor: 'section-2-3',
    question: 'Do local variables receive default values?',
    answer: 'No. A local variable must be definitely assigned before it is read. In a method, int n followed directly by a read of n fails compilation if no assignment intervenes. Fields and array elements receive default values.',
  },
  {
    id: 'static-instance', sectionAnchor: 'section-2-3',
    question: 'What is the difference between a static and instance variable?',
    answer: 'A static field belongs to its class, and every instance observes the same field for that loaded class. An instance field belongs to an object, so two Student objects can hold different names even when they share Student.college.',
  },
  {
    id: 'final-reference', sectionAnchor: 'section-2-3',
    question: 'Can final references point to mutable objects?',
    answer: 'Yes. After a final reference is assigned, its value stays fixed. For a final int[] values that refers to an array, values[0] = 7 can change the object while reassigning values itself produces a compile-time error.',
  },
  {
    id: 'var-inference', sectionAnchor: 'section-2-3',
    question: 'Is var dynamic typing?',
    answer: 'No. In var count = 1, the compiler infers int once from the initializer. Later assignments still follow the same int assignment rules.',
  },
  {
    id: 'byte-promotion', sectionAnchor: 'section-2-4',
    question: 'Why does adding two byte variables produce int?',
    answer: 'Binary numeric promotion widens both byte operands to int before ordinary addition. With byte a and byte b, a + b is an int expression even when the resulting value would fit in a byte.',
  },
  {
    id: 'cast-parse', sectionAnchor: 'section-2-4',
    question: 'What is the difference between casting and parsing?',
    answer: 'A cast requests a conversion allowed by Java’s type rules, such as (int) 9.9 yielding 9. Parsing interprets text according to a format, such as Integer.parseInt("42") yielding 42. Text that fails the accepted integer format or range can throw NumberFormatException.',
  },
  {
    id: 'decimal-rounding', sectionAnchor: 'section-2-4',
    question: 'Why does 0.1 + 0.2 produce 0.30000000000000004?',
    answer: 'The literals 0.1 and 0.2 are rounded to nearby values representable as binary double. Adding those values rounds again, and Java prints the resulting double as 0.30000000000000004. For exact decimal operands, construct BigDecimal values from decimal strings.',
  },
  {
    id: 'increment-position', sectionAnchor: 'section-2-4',
    question: 'What is the difference between x++ and ++x?',
    answer: 'Both increment the stored value. Postfix x++ yields the old value and prefix ++x yields the new value. Starting from x = 5, with postfix the expression yields 5 and x becomes 6. With prefix the expression yields 6 and x becomes 6.',
  },
  {
    id: 'short-circuit', sectionAnchor: 'section-2-5',
    question: 'What is short-circuit evaluation?',
    answer: 'Java evaluates the left operand first and can skip the right operand when that already determines the result. For &&, a false left operand is sufficient. For ||, a true left operand is sufficient. For example, text != null && text.length() > 0 calls length() only if text has a reference.',
  },
  {
    id: 'scanner-newline', sectionAnchor: 'section-2-6',
    question: 'Why does nextLine() sometimes appear to be skipped after nextInt()?',
    answer: 'nextInt() consumes a token. nextLine() reads from the current position to the end of that line and consumes its separator. If the integer ended the line, nextLine() returns an empty string. Consume that remainder before reading the following line, or read complete lines and parse the integer.',
  },
  {
    id: 'while-do-while', sectionAnchor: 'section-2-7',
    question: 'What is the difference between while and do-while?',
    answer: 'while checks its condition before entering the body, so the body can run zero times. do-while enters the body first and checks its condition afterward if execution reaches the condition.',
  },
  {
    id: 'array-length', sectionAnchor: 'section-2-8',
    question: 'Can an array change its length?',
    answer: 'No. Its length is fixed when the array object is created. To change the capacity, allocate a new array and copy the elements you want to retain, for example with Arrays.copyOf.',
  },
  {
    id: 'primitive-array-object', sectionAnchor: 'section-2-8',
    question: 'Is an array of primitives an object?',
    answer: 'Yes. For example, int[] is a reference type, the array itself is an object, and its elements are int values. The array inherits Object methods and can be referred to by an Object variable.',
  },
  {
    id: 'reference-array-default', sectionAnchor: 'section-2-8',
    question: 'Does new Student[5] create five Student objects?',
    answer: 'No. It creates one array with five Student reference slots initialized to null. Populate those slots by assigning Student references such as students[0] = new Student().',
  },
  {
    id: 'jagged-array', sectionAnchor: 'section-2-8',
    question: 'What is a jagged array?',
    answer: 'It is an array of arrays whose inner arrays can have different lengths. In int[][] rows = {{1, 2}, {3}}, rows[0].length is 2 and rows[1].length is 1. Traverse each inner array with its own length.',
  },
  {
    id: 'array-clone', sectionAnchor: 'section-2-8',
    question: 'What is the difference between array assignment and cloning?',
    answer: 'Assignment copies the reference value, so both variables refer to the same array. clone() creates a separate array and copies the elements. This is a shallow copy, so any copied reference elements can still point to the same objects.',
  },
  {
    id: 'overload-return-type', sectionAnchor: 'section-2-9',
    question: 'Can methods be overloaded by return type alone?',
    answer: 'No. A method signature includes the method name and formal parameter types, with additional rules for type parameters and erasure. A different return type alone cannot make a second overload with the same signature.',
  },
  {
    id: 'varargs-position', sectionAnchor: 'section-2-9',
    question: 'Where must a varargs parameter appear?',
    answer: 'It must be last in the formal parameter list. For example, log(String label, int... values) is legal. The method body receives values as an int array.',
  },
  {
    id: 'pass-by-value', sectionAnchor: 'section-2-9',
    question: 'Is Java pass-by-reference?',
    answer: 'No. Java passes all arguments by value. A primitive argument supplies a copied primitive value, and an object argument supplies a copied reference value. Assigning a different value to the parameter leaves the caller’s variable unchanged.',
  },
  {
    id: 'shared-object-mutation', sectionAnchor: 'section-2-9',
    question: "Why can a method modify an object without changing the caller's reference?",
    answer: 'The reference copied into the parameter initially identifies the same object as the caller’s reference. A mutation such as values[0] = 99 updates the shared object. Assigning a different array to the parameter redirects only that local parameter.',
  },
  {
    id: 'recursion-exhaustion', sectionAnchor: 'section-2-10',
    question: 'What happens if recursion does not terminate?',
    answer: 'If recursive calls keep creating frames beyond the thread’s available stack, execution throws StackOverflowError. Use a reachable base case and ensure each recursive step makes progress toward it.',
  },
]

export const challenges: OutputChallenge[] = [
  {
    id: 'integer-division-cast',
    code: `int a = 7;
int b = 2;
System.out.println((double)(a / b));`,
    output: '3.0',
    explanation: 'Both operands of the division are int, so a / b truncates to 3. The cast then converts that already-computed int to double, and println displays 3.0.',
  },
  {
    id: 'increment-order',
    code: `int x = 5;
System.out.println(x++ + ++x);`,
    output: '12',
    explanation: 'Java evaluates the operands left to right. x++ yields 5 and stores 6. ++x then stores and yields 7. The sum is 5 + 7.',
  },
  {
    id: 'byte-increment',
    code: `byte a = 127;
a++;
System.out.println(a);`,
    output: '-128',
    explanation: 'The increment computes 128 and narrows it back to byte before storing it. The low eight bits are 10000000, which represent -128 as a signed byte.',
  },
  {
    id: 'string-concatenation-order',
    code: `System.out.println("Java" + 10 + 20);`,
    output: 'Java1020',
    explanation: 'The operators group from left to right. The first + forms Java10 by string concatenation, and the second + appends 20 to that string.',
  },
  {
    id: 'shared-array-index',
    code: `int[] a = {1, 2, 3};
int[] b = a;
b[1] = 100;
System.out.println(a[1]);`,
    output: '100',
    explanation: 'The assignment to b copies the reference in a. Writing index 1 through b changes the only array, so reading index 1 through a gets 100.',
  },
  {
    id: 'enhanced-for-copy',
    code: `int[] a = {1, 2, 3};
for (int n : a) {
    n *= 2;
}
System.out.println(a[0]);`,
    output: '1',
    explanation: 'Each iteration copies the current int element into n. The multiplication updates that local variable only. The array element at index 0 retains its initial value.',
  },
  {
    id: 'short-circuit-null',
    code: `String text = null;
System.out.println(text != null
    && text.length() > 0);`,
    output: 'false',
    explanation: 'text != null is false. Java skips the right operand of &&, so length() is never called and the full expression is false.',
  },
  {
    id: 'empty-for-body',
    code: `for (int i = 0; i < 5; i++); {
    System.out.println("Hello");
}`,
    output: 'Hello',
    explanation: 'The semicolon after the for header is its empty body. It runs five times. The block that follows runs once after the loop ends, printing Hello on one line.',
  },
  {
    id: 'jagged-row-length',
    code: `int[][] a = {{1,2}, {3,4,5}};
System.out.println(a[1].length);`,
    output: '3',
    explanation: 'The outer array uses zero-based indices. a[1] refers to the second row, which has the three elements 3, 4, and 5.',
  },
  {
    id: 'int-overflow',
    code: `int x = Integer.MAX_VALUE;
System.out.println(x + 1);`,
    output: '-2147483648',
    explanation: 'Java int addition keeps the low 32 bits. Adding 1 to 2147483647 sets the sign bit and clears the 31 other bits, yielding Integer.MIN_VALUE.',
  },
]

export const quiz: Question[] = [
  {
    id: 'primitive-type',
    question: 'Which is not a primitive type?',
    options: ['char', 'boolean', 'String', 'double'],
    correct: 2,
    explanation: 'String is a class, so a String variable holds an object reference or null. char, boolean, and double are primitive types.',
  },
  {
    id: 'int-field-default',
    question: 'What is the default value of an uninitialized int instance field?',
    options: ['null', '0', 'Undefined', 'Compilation error'],
    correct: 1,
    explanation: 'An int field receives the default value 0. Local variables used in methods have their own definite-assignment rules.',
  },
  {
    id: 'integer-division',
    question: 'What is the result of 7 / 2 using two int operands?',
    options: ['3.5', '4', '3', 'Compilation error'],
    correct: 2,
    explanation: 'Multiplicative operations on these int operands produce an int. Division truncates toward zero, so the fractional part is discarded.',
  },
  {
    id: 'byte-addition-type',
    question: 'What is the type of the expression byteVariable + byteVariable?',
    options: ['byte', 'short', 'int', 'long'],
    correct: 2,
    explanation: 'Binary numeric promotion converts both byte operands to int before addition.',
  },
  {
    id: 'final-reference-reassignment',
    question: 'What does final prevent for a reference variable?',
    options: ['Object mutation', 'Garbage collection', 'Reference reassignment', 'Method calls'],
    correct: 2,
    explanation: 'After assignment, a final variable keeps its reference value. The object can still be mutable and can expose instance methods.',
  },
  {
    id: 'short-circuit-and',
    question: 'Which operator performs short-circuit AND?',
    options: ['&', '&&', '^', '!'],
    correct: 1,
    explanation: '&& evaluates its right operand only when its left operand is true. Boolean & evaluates both operands when evaluation of the left operand completes normally.',
  },
  {
    id: 'post-test-loop',
    question: 'Which loop executes its body before its first condition check?',
    options: ['for', 'while', 'Enhanced for', 'do-while'],
    correct: 3,
    explanation: 'A do-while loop enters the body first and checks the condition at the end, if reached.',
  },
  {
    id: 'last-array-index',
    question: 'What is the last valid index of an array with length 10?',
    options: ['10', '11', '9', '8'],
    correct: 2,
    explanation: 'Java array indexing starts at 0, so the last valid index of a nonempty array is length - 1.',
  },
  {
    id: 'string-array-creation',
    question: 'What does new String[5] create?',
    options: ['Five String objects', 'An array with five null references', 'An empty String', 'A compilation error'],
    correct: 1,
    explanation: 'This creates one array object with five elements of reference type. Those elements get the default reference value null.',
  },
  {
    id: 'binary-search-order',
    question: 'What is required before using binary search?',
    options: ['A two-dimensional array', 'Negative elements', 'Sorted data', 'A varargs method'],
    correct: 2,
    explanation: 'The comparison at the midpoint can rule out one side only when the data is sorted under the same ordering the search uses.',
  },
  {
    id: 'return-type-only-overload',
    question: 'Can two methods differ only by return type?',
    options: ['Yes', 'No', 'Only static methods', 'Only void methods'],
    correct: 1,
    explanation: 'Within the same class, declarations with the same name and parameter types cannot be overloaded solely by changing their return type.',
  },
  {
    id: 'varargs-last',
    question: 'Where must a varargs parameter appear?',
    options: ['First', 'Anywhere', 'Last', 'Outside the method'],
    correct: 2,
    explanation: 'Java permits a variable-arity parameter only at the end of a formal parameter list.',
  },
  {
    id: 'copy-object-reference-value',
    question: 'How does Java pass object arguments?',
    options: ['By copying the whole object', 'By reference', 'By copying the reference value', 'By pointer arithmetic'],
    correct: 2,
    explanation: 'The argument value is copied into the parameter. Both reference values can identify the same object, while the variables that hold them are independent.',
  },
  {
    id: 'recursive-stack-overflow',
    question: 'What may happen when recursion continues indefinitely?',
    options: ['Automatic optimization always terminates it', 'StackOverflowError', 'ArrayStoreException', 'NumberFormatException'],
    correct: 1,
    explanation: 'Continuing recursive invocation can exhaust the stack available to the current thread and raise StackOverflowError.',
  },
  {
    id: 'decimal-arithmetic-class',
    question: 'Which class is suitable for exact decimal financial arithmetic?',
    options: ['Float', 'Double', 'BigDecimal', 'Character'],
    correct: 2,
    explanation: 'BigDecimal supports arbitrary-precision decimal values and explicit rounding rules. Construct decimal inputs from text when their decimal digits matter, and choose a rounding policy when an operation such as division needs one.',
  },
]

// The assignment titles, groups, and descriptions follow PDF pages 135–137.
export const assignments: Assignment[] = [
  { id: 'basic-calculator', difficulty: 'Beginner', title: 'Basic calculator', description: 'Accept two numbers and an arithmetic operator using Scanner and switch.' },
  { id: 'temperature-converter', difficulty: 'Beginner', title: 'Temperature converter', description: 'Convert Celsius to Fahrenheit and Fahrenheit to Celsius.' },
  { id: 'even-or-odd', difficulty: 'Beginner', title: 'Even or odd', description: 'Determine whether an integer is even or odd.' },
  { id: 'largest-of-three', difficulty: 'Beginner', title: 'Largest of three', description: 'Find the largest among three numbers, including ties.' },
  { id: 'grade-calculator', difficulty: 'Beginner', title: 'Grade calculator', description: 'Validate marks and assign a grade.' },
  { id: 'multiplication-table', difficulty: 'Beginner', title: 'Multiplication table', description: 'Print the multiplication table of an entered number.' },
  { id: 'sum-of-digits', difficulty: 'Beginner', title: 'Sum of digits', description: 'Calculate the sum of digits of a nonnegative integer.' },
  { id: 'prime-number-check', difficulty: 'Beginner', title: 'Prime number check', description: 'Determine whether a given integer is prime.' },
  { id: 'palindrome-number', difficulty: 'Intermediate', title: 'Palindrome number', description: 'Check whether a nonnegative integer reads the same in both directions.' },
  { id: 'fibonacci-series', difficulty: 'Intermediate', title: 'Fibonacci series', description: 'Generate the first n terms iteratively.' },
  { id: 'array-statistics', difficulty: 'Intermediate', title: 'Array statistics', description: 'Calculate sum, average, minimum and maximum.' },
  { id: 'reverse-array', difficulty: 'Intermediate', title: 'Reverse an array', description: 'Reverse the original array without creating a second array.' },
  { id: 'second-largest-distinct', difficulty: 'Intermediate', title: 'Second largest distinct element', description: 'Find the second largest distinct value and handle duplicates.' },
  { id: 'linear-and-binary-search', difficulty: 'Intermediate', title: 'Linear and binary search', description: 'Implement both algorithms and count their comparisons.' },
  { id: 'bubble-sort', difficulty: 'Intermediate', title: 'Bubble sort', description: 'Sort an array in ascending and descending order.' },
  { id: 'remove-duplicates', difficulty: 'Intermediate', title: 'Remove duplicates', description: 'Build an array containing only distinct elements.' },
  { id: 'matrix-transpose', difficulty: 'Advanced', title: 'Matrix transpose', description: 'Convert rows into columns in a rectangular matrix.' },
  { id: 'matrix-multiplication', difficulty: 'Advanced', title: 'Matrix multiplication', description: 'Multiply two compatible rectangular matrices.' },
  { id: 'recursive-factorial', difficulty: 'Advanced', title: 'Recursive factorial', description: 'Implement factorial with valid input and overflow checks.' },
  { id: 'recursive-binary-search', difficulty: 'Advanced', title: 'Recursive binary search', description: 'Implement binary search using recursion.' },
  { id: 'method-overloading', difficulty: 'Advanced', title: 'Method overloading', description: 'Build a calculator supporting int and double values.' },
  { id: 'varargs-statistics', difficulty: 'Advanced', title: 'Varargs statistics', description: 'Create methods for sum, minimum, maximum and average.' },
  { id: 'banking-simulation', difficulty: 'Advanced', title: 'Menu-driven banking simulation', description: 'Implement balance inquiry, deposits and withdrawals with BigDecimal.' },
  { id: 'student-result-analyzer', difficulty: 'Advanced', title: 'Student result analyzer', description: 'Extend the integrated project to process multiple students.' },
]
