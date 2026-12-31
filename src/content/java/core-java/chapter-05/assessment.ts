import type { Assignment, AssignmentGroup, InterviewQuestion, OutputChallenge, Question } from '../../../types'

// Prompts and choices follow the source. Collapsed answers were reconstructed.

export const interview: InterviewQuestion[] = [
  {
    "id": "is-string-a-primitive-data-type",
    "question": "Is String a primitive data type?",
    "answer": "String is a reference type declared by java.lang.String. A literal gives you a reference. A String variable can also hold null."
  },
  {
    "id": "why-is-string-immutable",
    "question": "Why is String immutable?",
    "answer": "The class exposes no mutators and protects its representation. Immutability permits safe sharing and stable equality and hashing. A method returning an uppercase name leaves any saved alias reading the original name."
  },
  {
    "id": "what-is-the-difference-between-string-immutability-and-a-final-reference",
    "question": "What is the difference between String immutability and a final reference?",
    "answer": "The String value cannot change. A final reference also cannot be reassigned, irrespective of whether the object itself is mutable. A final StringBuilder still accepts append. An ordinary String variable can point to a new value."
  },
  {
    "id": "where-is-the-string-pool-located",
    "question": "Where is the String pool located?",
    "answer": "In modern HotSpot the interned String instances are heap objects. The intern table is distinct from a class’s runtime constant pool."
  },
  {
    "id": "what-is-the-difference-between-and-equals-for-strings",
    "question": "What is the difference between == and equals() for Strings?",
    "answer": "== compares reference identity. equals() checks whether both String values contain the same UTF-16 sequence. Two separately constructed names can pass equals even when their references differ."
  },
  {
    "id": "what-does-intern-do",
    "question": "What does intern() do?",
    "answer": "It returns the canonical reference for an equal String, adding this String to the pool if no equal canonical String is present. Retain the return value. The call cannot reassign your local variable."
  },
  {
    "id": "how-many-objects-does-new-string-java-create",
    "question": "How many objects does new String(\"Java\") create?",
    "answer": "The explicit new expression creates one distinct String. Resolving the literal can also establish its canonical instance if that value was not already resolved or present."
  },
  {
    "id": "why-does-ja-va-share-identity-with-the-literal-java",
    "question": "Why does \"Ja\" + \"va\" share identity with the literal \"Java\"?",
    "answer": "The expression is a compile-time String constant. Its result is interned like a literal. Replace the first part with a value read from input and the concatenation runs at runtime."
  },
  {
    "id": "does-every-string-method-create-a-new-string-object",
    "question": "Does every String method create a new String object?",
    "answer": "No. Some return other types or the original instance. An operation that changes the text cannot mutate that String."
  },
  {
    "id": "what-is-the-difference-between-stringbuilder-and-stringbuffer",
    "question": "What is the difference between StringBuilder and StringBuffer?",
    "answer": "Both hold mutable text. StringBuffer synchronizes applicable operations, while StringBuilder is normally preferred when there is no need for that synchronization."
  },
  {
    "id": "what-is-the-default-capacity-of-stringbuilder",
    "question": "What is the default capacity of StringBuilder?",
    "answer": "16 UTF-16 code units for the no-argument constructor. The initial length is zero, so charAt(0) still fails."
  },
  {
    "id": "what-happens-when-stringbuilder-exceeds-capacity",
    "question": "What happens when StringBuilder exceeds capacity?",
    "answer": "It grows to accommodate the required length, typically using at least twice the previous capacity plus two if growth is needed, subject to implementation and size limits. With ordinary OpenJDK growth, going from 16 to 17 used units typically produces capacity 34."
  },
  {
    "id": "why-is-stringbuilder-preferred-for-repeated-concatenation",
    "question": "Why is StringBuilder preferred for repeated concatenation?",
    "answer": "It appends to a mutable buffer with amortized growth, avoiding construction of a full new immutable prefix on each append."
  },
  {
    "id": "what-is-the-difference-between-length-and-codepointcount",
    "question": "What is the difference between length() and codePointCount()?",
    "answer": "length() counts UTF-16 units. codePointCount() counts Unicode code points across the selected UTF-16 index range. For A followed by a supplementary emoji, the counts are three and two. A combining accent can still make a visible character span multiple points."
  },
  {
    "id": "can-a-single-emoji-require-two-java-char-values",
    "question": "Can a single emoji require two Java char values?",
    "answer": "Yes. A supplementary code point such as U+1F600 takes a UTF-16 surrogate pair."
  },
  {
    "id": "what-is-the-difference-between-trim-and-strip",
    "question": "What is the difference between trim() and strip()?",
    "answer": "trim() removes leading and trailing code units at or below U+0020. strip() uses Character.isWhitespace."
  },
  {
    "id": "what-are-wrapper-classes",
    "question": "What are wrapper classes?",
    "answer": "They are immutable reference types representing primitive values, such as Integer for int and Boolean for boolean."
  },
  {
    "id": "why-are-wrapper-classes-required",
    "question": "Why are wrapper classes required?",
    "answer": "They let primitives participate in reference-only APIs such as generics and can represent absence with null. They also offer utility methods. An unentered grade can stay null at the boundary. Decide what that means before doing arithmetic."
  },
  {
    "id": "why-is-java-commonly-described-as-not-purely-object-oriented",
    "question": "Why is Java commonly described as not purely object-oriented?",
    "answer": "Java includes primitive types that are not objects, even though wrapper classes provide reference counterparts."
  },
  {
    "id": "which-wrapper-classes-do-not-extend-number",
    "question": "Which wrapper classes do not extend Number?",
    "answer": "Character and Boolean. Numeric promotion can turn a primitive char into an int in an expression. Its wrapper still represents a UTF-16 unit."
  },
  {
    "id": "are-wrapper-objects-immutable",
    "question": "Are wrapper objects immutable?",
    "answer": "Yes. Wrapper instances do not expose operations that mutate their represented primitive value. Incrementing an Integer variable replaces its reference after arithmetic. An alias keeps the previous value."
  },
  {
    "id": "what-is-the-difference-between-parseint-and-valueof",
    "question": "What is the difference between parseInt() and valueOf()?",
    "answer": "Integer.parseInt returns primitive int. Integer.valueOf returns an Integer reference, possibly a cached instance. For a list, remove(parseInt(...)) selects an index and remove(Integer.valueOf(...)) can remove an equal value."
  },
  {
    "id": "what-is-autoboxing",
    "question": "What is autoboxing?",
    "answer": "It is a conversion from a primitive value to its corresponding wrapper reference. Adding 85 to a List of Integer requires boxing. The compiler can use Integer.valueOf and reuse an instance."
  },
  {
    "id": "what-is-unboxing",
    "question": "What is unboxing?",
    "answer": "It is a conversion from a wrapper reference to the corresponding primitive, with a NullPointerException for null."
  },
  {
    "id": "what-is-the-guaranteed-integer-valueof-cache-range",
    "question": "What is the guaranteed Integer.valueOf() cache range?",
    "answer": "-128 through 127 inclusive. An implementation can cache values beyond that range. For a portable check compare values, including when testing two copies of 128."
  },
  {
    "id": "what-happens-when-a-null-integer-is-assigned-to-int",
    "question": "What happens when a null Integer is assigned to int?",
    "answer": "The unboxing conversion throws NullPointerException. Look for implicit conversions in arithmetic, a Boolean condition or a numeric conditional expression."
  },
  {
    "id": "does-boolean-parseboolean-1-return-true",
    "question": "Does Boolean.parseBoolean(\"1\") return true?",
    "answer": "No. It returns true only for a case-insensitive comparison with the text true. A typo such as ture also yields false. Validate both accepted spellings if invalid input must be rejected."
  },
  {
    "id": "what-are-generics",
    "question": "What are generics?",
    "answer": "Generics parameterize types and methods so the compiler can check compatible values while the implementation remains reusable."
  },
  {
    "id": "can-a-generic-type-argument-be-int",
    "question": "Can a generic type argument be int?",
    "answer": "No in Java 17. Use Integer as a reference-type argument. An int array is itself a reference type, so a list of int arrays is allowed."
  },
  {
    "id": "what-is-a-raw-type",
    "question": "What is a raw type?",
    "answer": "A generic type name used without type arguments, such as List. Raw operations can bypass checks and yield unchecked warnings or failures."
  },
  {
    "id": "what-is-the-diamond-operator",
    "question": "What is the diamond operator?",
    "answer": "<> allows the compiler to infer applicable type arguments when creating a generic instance. For example, the assignment target List<String> constrains the element type of new ArrayList<>()."
  },
  {
    "id": "what-is-a-bounded-type-parameter",
    "question": "What is a bounded type parameter?",
    "answer": "A type parameter with an upper bound, such as T extends Number, restricts the permitted arguments and enables members of the bound."
  },
  {
    "id": "why-is-list-integer-not-a-subtype-of-list-number",
    "question": "Why is List<Integer> not a subtype of List<Number>?",
    "answer": "Parameterized List is invariant. Treating List<Integer> as List<Number> would otherwise permit inserting a Double."
  },
  {
    "id": "what-are-the-three-wildcard-categories",
    "question": "What are the three wildcard categories?",
    "answer": "Unbounded ?, upper-bounded ? extends T, and lower-bounded ? super T. For a marks list use the first to count entries, the second to read numbers and the third to add scores of type T."
  },
  {
    "id": "what-is-pecs",
    "question": "What is PECS?",
    "answer": "Producer Extends, Consumer Super. Read T from a producer and write T into a consumer."
  },
  {
    "id": "can-you-insert-an-integer-into-list-extends-number",
    "question": "Can you insert an Integer into List<? extends Number>?",
    "answer": "No. The actual element type could be a different subtype of Number. null is type-correct, subject to the list’s runtime policy."
  },
  {
    "id": "what-can-you-safely-read-from-list-super-integer",
    "question": "What can you safely read from List<? super Integer>?",
    "answer": "Object is the safe static read type without more information. A List<Object> might already contain a student name before receiving an Integer."
  },
  {
    "id": "what-is-wildcard-capture",
    "question": "What is wildcard capture?",
    "answer": "The compiler gives an unknown wildcard a fresh type variable so a helper can use that one consistent type for related operations."
  },
  {
    "id": "what-is-type-erasure",
    "question": "What is type erasure?",
    "answer": "The compiler maps generic types to their erased forms, often Object or the erasure of the leftmost bound, and inserts casts where needed."
  },
  {
    "id": "what-is-a-bridge-method",
    "question": "What is a bridge method?",
    "answer": "A synthetic method generated to preserve applicable overriding after erasure changes a specialization’s signature. Look for ACC_BRIDGE in javap -v. An incompatible raw argument can fail the forwarding cast before the specialized method runs."
  },
  {
    "id": "can-a-generic-class-directly-instantiate-t",
    "question": "Can a generic class directly instantiate T?",
    "answer": "No. A type parameter is not a constructible class expression. Pass a constructor reference, Supplier or appropriately typed factory."
  },
  {
    "id": "can-java-reflection-retrieve-generic-information",
    "question": "Can Java reflection retrieve generic information?",
    "answer": "Yes for declaration signatures that are retained in metadata, such as some fields and method signatures. An ordinary instance does not carry its concrete type argument."
  },
  {
    "id": "what-is-heap-pollution",
    "question": "What is heap pollution?",
    "answer": "It is a violated parameterized type contract, often caused by raw types, unchecked casts or unsafe generic varargs. The failure may surface later. Inspect unchecked writes as well as the line that threw."
  },
  {
    "id": "how-does-spring-data-use-generics",
    "question": "How does Spring Data use generics?",
    "answer": "For example, JpaRepository<Student, Long> supplies the entity and identifier types so repository operations can be checked consistently. A Long identifier constrains calls to findById. It cannot prove that a database row exists."
  }
]

export const quiz: Question[] = [
  {
    "id": "which-statement-about-string-is-correct",
    "question": "Which statement about String is correct?",
    "options": [
      "It is primitive",
      "It is mutable",
      "It is an immutable reference type",
      "It cannot contain Unicode"
    ],
    "correct": 2,
    "explanation": "String is a reference type declared by java.lang.String."
  },
  {
    "id": "which-method-compares-string-content",
    "question": "Which method compares String content?",
    "options": [
      "==",
      "equals()",
      "getClass()",
      "capacity()"
    ],
    "correct": 1,
    "explanation": "== compares reference identity. equals() checks whether both String values contain the same UTF-16 sequence."
  },
  {
    "id": "what-does-string-intern-return",
    "question": "What does String.intern() return?",
    "options": [
      "A mutable copy",
      "The canonical String reference",
      "The String length",
      "A character array"
    ],
    "correct": 1,
    "explanation": "It returns the canonical reference for an equal String, adding this String to the pool if no equal canonical String is present."
  },
  {
    "id": "what-is-the-result-of-java-substring-1-3",
    "question": "What is the result of \"Java\".substring(1, 3)?",
    "options": [
      "Jav",
      "av",
      "ava",
      "Ja"
    ],
    "correct": 1,
    "explanation": "Index 1 is inclusive and index 3 is exclusive. The result contains a and v."
  },
  {
    "id": "which-type-is-usually-preferable-for-repeatedly-appending-text-in-a-single-thread",
    "question": "Which type is usually preferable for repeatedly appending text in a single thread?",
    "options": [
      "Integer",
      "StringBuilder",
      "Character",
      "Object"
    ],
    "correct": 1,
    "explanation": "It appends to a mutable buffer with amortized growth, avoiding construction of a full new immutable prefix on each append."
  },
  {
    "id": "what-is-the-default-no-argument-stringbuilder-capacity",
    "question": "What is the default no-argument StringBuilder capacity?",
    "options": [
      "0",
      "8",
      "16",
      "32"
    ],
    "correct": 2,
    "explanation": "16 UTF-16 code units for the no-argument constructor."
  },
  {
    "id": "what-does-java-string-length-count",
    "question": "What does Java String.length() count?",
    "options": [
      "UTF-8 bytes",
      "Words",
      "UTF-16 code units",
      "Grapheme clusters"
    ],
    "correct": 2,
    "explanation": "length() counts UTF-16 units. codePointCount() counts Unicode code points across the selected UTF-16 index range."
  },
  {
    "id": "which-method-accepts-a-regex-for-replacing-matching-text",
    "question": "Which method accepts a regex for replacing matching text?",
    "options": [
      "replaceAll()",
      "charAt()",
      "concat()",
      "length()"
    ],
    "correct": 0,
    "explanation": "replaceAll accepts a regular expression. replace performs literal text replacement."
  },
  {
    "id": "which-class-wraps-the-primitive-char",
    "question": "Which class wraps the primitive char?",
    "options": [
      "Char",
      "String",
      "Character",
      "Byte"
    ],
    "correct": 2,
    "explanation": "Character is the wrapper type corresponding to char."
  },
  {
    "id": "which-wrapper-does-not-extend-number",
    "question": "Which wrapper does not extend Number?",
    "options": [
      "Integer",
      "Double",
      "Long",
      "Boolean"
    ],
    "correct": 3,
    "explanation": "Character and Boolean."
  },
  {
    "id": "what-does-integer-parseint-123-return",
    "question": "What does Integer.parseInt(\"123\") return?",
    "options": [
      "String",
      "Integer reference",
      "Primitive int",
      "Primitive long"
    ],
    "correct": 2,
    "explanation": "Integer.parseInt returns primitive int. Integer.valueOf returns an Integer reference, possibly a cached instance."
  },
  {
    "id": "what-is-automatic-primitive-to-wrapper-conversion-called",
    "question": "What is automatic primitive-to-wrapper conversion called?",
    "options": [
      "Casting",
      "Autoboxing",
      "Type erasure",
      "Interning"
    ],
    "correct": 1,
    "explanation": "It is a conversion from a primitive value to its corresponding wrapper reference."
  },
  {
    "id": "what-is-the-guaranteed-integer-valueof-cache-range",
    "question": "What is the guaranteed Integer.valueOf() cache range?",
    "options": [
      "0 to 100",
      "-128 to 127",
      "-255 to 255",
      "All int values"
    ],
    "correct": 1,
    "explanation": "-128 through 127 inclusive. An implementation can cache values beyond that range."
  },
  {
    "id": "what-happens-when-a-null-integer-is-unboxed",
    "question": "What happens when a null Integer is unboxed?",
    "options": [
      "It becomes zero",
      "It becomes false",
      "NullPointerException",
      "Compilation always fails"
    ],
    "correct": 2,
    "explanation": "The unboxing conversion throws NullPointerException."
  },
  {
    "id": "what-does-boolean-parseboolean-1-return",
    "question": "What does Boolean.parseBoolean(\"1\") return?",
    "options": [
      "true",
      "false",
      "1",
      "NumberFormatException"
    ],
    "correct": 1,
    "explanation": "No. It returns true only for a case-insensitive comparison with the text true."
  },
  {
    "id": "which-generic-type-is-valid-in-java-17",
    "question": "Which generic type is valid in Java 17?",
    "options": [
      "List<int>",
      "List<double>",
      "List<Integer>",
      "List<void>"
    ],
    "correct": 2,
    "explanation": "No in Java 17. Use Integer as a reference-type argument."
  },
  {
    "id": "can-list-integer-be-directly-assigned-to-list-number",
    "question": "Can List<Integer> be directly assigned to List<Number>?",
    "options": [
      "Yes",
      "No",
      "Only if empty",
      "Only if final"
    ],
    "correct": 1,
    "explanation": "Parameterized List is invariant. Treating List<Integer> as List<Number> would otherwise permit inserting a Double."
  },
  {
    "id": "which-wildcard-is-suitable-for-reading-values-as-number",
    "question": "Which wildcard is suitable for reading values as Number?",
    "options": [
      "? super Integer",
      "? extends Number",
      "? alone always returns Number",
      "No wildcard is supported"
    ],
    "correct": 1,
    "explanation": "An upper bound of Number guarantees the result can be read as Number."
  },
  {
    "id": "which-wildcard-is-suitable-for-inserting-integer-values-into-a-destination-list",
    "question": "Which wildcard is suitable for inserting Integer values into a destination list?",
    "options": [
      "? extends Number",
      "? extends Integer",
      "? super Integer",
      "?"
    ],
    "correct": 2,
    "explanation": "A lower bound of Integer permits inserting Integer values."
  },
  {
    "id": "what-does-pecs-stand-for",
    "question": "What does PECS stand for?",
    "options": [
      "Producer Extends, Consumer Super",
      "Primitive Erasure, Class Storage",
      "Producer Equals, Consumer Static",
      "Parameter Extension, Class Scope"
    ],
    "correct": 0,
    "explanation": "Producer Extends, Consumer Super. Read T from a producer and write T into a consumer."
  },
  {
    "id": "an-unbounded-t-generally-erases-to-which-type",
    "question": "An unbounded T generally erases to which type?",
    "options": [
      "String",
      "Number",
      "Object",
      "Integer"
    ],
    "correct": 2,
    "explanation": "The compiler maps generic types to their erased forms, often Object or the erasure of the leftmost bound, and inserts casts where needed."
  },
  {
    "id": "why-are-bridge-methods-generated",
    "question": "Why are bridge methods generated?",
    "options": [
      "To allocate wrapper objects",
      "To preserve applicable polymorphism after erasure",
      "To prevent all exceptions",
      "To intern strings"
    ],
    "correct": 1,
    "explanation": "A synthetic method generated to preserve applicable overriding after erasure changes a specialization’s signature."
  },
  {
    "id": "can-a-generic-class-declare-a-static-field-using-its-class-type-parameter-t-directly",
    "question": "Can a generic class declare a static field using its class type parameter T directly?",
    "options": [
      "Yes",
      "No",
      "Only for String",
      "Only for Integer"
    ],
    "correct": 1,
    "explanation": "The static field belongs to the class, independently of any instance type argument."
  },
  {
    "id": "which-can-test-whether-an-arbitrary-object-is-a-list-without-asserting-its-element-type",
    "question": "Which can test whether an arbitrary Object is a List without asserting its element type?",
    "options": [
      "instanceof List<?>",
      "instanceof List<String>",
      "instanceof List<int>",
      "instanceof T"
    ],
    "correct": 0,
    "explanation": "List<?> is reifiable, so instanceof can test its runtime class without asserting the element type."
  },
  {
    "id": "what-is-a-possible-cause-of-heap-pollution",
    "question": "What is a possible cause of heap pollution?",
    "options": [
      "Using String.equals()",
      "Using type-safe generic methods",
      "Unsafe raw-type operations",
      "Using immutable wrappers"
    ],
    "correct": 2,
    "explanation": "It is a violated parameterized type contract, often caused by raw types, unchecked casts or unsafe generic varargs."
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "level-1-strings",
    "title": "Level 1 — Strings"
  },
  {
    "id": "level-2-wrapper-classes",
    "title": "Level 2 — Wrapper classes"
  },
  {
    "id": "level-3-generics",
    "title": "Level 3 — Generics"
  },
  {
    "id": "level-4-integrated-mini-projects",
    "title": "Level 4 — Integrated mini-projects"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "reverse-a-string",
    "title": "Reverse a String",
    "description": "Implement reversal manually, then compare it with StringBuilder.reverse().",
    "group": "level-1-strings"
  },
  {
    "id": "palindrome-checker",
    "title": "Palindrome checker",
    "description": "Check whether a given String is a palindrome using a clearly defined case and whitespace policy.",
    "group": "level-1-strings"
  },
  {
    "id": "character-frequency",
    "title": "Character frequency",
    "description": "Count occurrences of a given character in a String.",
    "group": "level-1-strings"
  },
  {
    "id": "word-counter",
    "title": "Word counter",
    "description": "Count words and handle repeated whitespace.",
    "group": "level-1-strings"
  },
  {
    "id": "anagram-checker",
    "title": "Anagram checker",
    "description": "Determine whether two strings contain the same characters with the same frequencies.",
    "group": "level-1-strings"
  },
  {
    "id": "string-compression",
    "title": "String compression",
    "description": "Convert AAABBC into A3B2C1.",
    "group": "level-1-strings"
  },
  {
    "id": "string-identity-experiment",
    "title": "String identity experiment",
    "description": "Compare literals, new String(), intern(), final constants and runtime concatenation.",
    "group": "level-1-strings"
  },
  {
    "id": "unicode-inspector",
    "title": "Unicode inspector",
    "description": "Display UTF-16 length, code-point count and UTF-8 byte count for multilingual text.",
    "group": "level-1-strings"
  },
  {
    "id": "input-validator",
    "title": "Input validator",
    "description": "Validate student roll numbers and course codes using regular expressions.",
    "group": "level-1-strings"
  },
  {
    "id": "all-eight-wrappers",
    "title": "All eight wrappers",
    "description": "Demonstrate boxing and unboxing for every primitive wrapper.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "safe-integer-parser",
    "title": "Safe integer parser",
    "description": "Read a String and report invalid input or overflow without crashing.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "number-system-converter",
    "title": "Number-system converter",
    "description": "Convert between binary, octal, decimal and hexadecimal.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "integer-cache-experiment",
    "title": "Integer cache experiment",
    "description": "Compare identity and value equality inside and outside the guaranteed cache range.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "nullable-marks",
    "title": "Nullable marks",
    "description": "Distinguish missing student marks from an actual score of zero.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "boolean-validation",
    "title": "Boolean validation",
    "description": "Implement strict parsing that rejects invalid boolean text.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "boxing-bytecode",
    "title": "Boxing bytecode",
    "description": "Use javap -c to inspect generated valueOf() and intValue() calls.",
    "group": "level-2-wrapper-classes"
  },
  {
    "id": "generic-box",
    "title": "Generic Box",
    "description": "Implement a type-safe container with get() and set().",
    "group": "level-3-generics"
  },
  {
    "id": "generic-pair",
    "title": "Generic Pair",
    "description": "Create a reusable key-value pair class with two type parameters.",
    "group": "level-3-generics"
  },
  {
    "id": "generic-array-printer",
    "title": "Generic array printer",
    "description": "Write a reusable method accepting compatible reference arrays.",
    "group": "level-3-generics"
  },
  {
    "id": "bounded-calculator",
    "title": "Bounded calculator",
    "description": "Accept Number subtypes and calculate their approximate average.",
    "group": "level-3-generics"
  },
  {
    "id": "generic-maximum",
    "title": "Generic maximum",
    "description": "Implement maximum selection using Comparable<? super T>.",
    "group": "level-3-generics"
  },
  {
    "id": "wildcard-experiment",
    "title": "Wildcard experiment",
    "description": "Implement methods using unbounded, upper-bounded and lower-bounded wildcards.",
    "group": "level-3-generics"
  },
  {
    "id": "pecs-copy-utility",
    "title": "PECS copy utility",
    "description": "Copy compatible values between source and destination collections.",
    "group": "level-3-generics"
  },
  {
    "id": "wildcard-capture",
    "title": "Wildcard capture",
    "description": "Swap elements within a mutable List<?> using a generic helper method.",
    "group": "level-3-generics"
  },
  {
    "id": "bridge-method-inspection",
    "title": "Bridge method inspection",
    "description": "Compile a generic superclass and specialized subclass, then inspect the generated bridge method.",
    "group": "level-3-generics"
  },
  {
    "id": "heap-pollution-experiment",
    "title": "Heap pollution experiment",
    "description": "Reproduce an unchecked raw-type insertion, identify the failure and repair the types.",
    "group": "level-3-generics"
  },
  {
    "id": "text-analyzer",
    "title": "Text analyzer",
    "description": "Generate word counts, Unicode statistics and a formatted report.",
    "group": "level-4-integrated-mini-projects"
  },
  {
    "id": "generic-inventory-system",
    "title": "Generic inventory system",
    "description": "Store products using a generic repository and validate numeric fields.",
    "group": "level-4-integrated-mini-projects"
  },
  {
    "id": "student-scoreapp-extension",
    "title": "Student ScoreApp extension",
    "description": "Add duplicate-ID validation, interactive input and graceful empty-result handling.",
    "group": "level-4-integrated-mini-projects"
  },
  {
    "id": "generic-api-response",
    "title": "Generic API response",
    "description": "Design a reusable immutable response type for successful and unsuccessful operations.",
    "group": "level-4-integrated-mini-projects"
  },
  {
    "id": "string-performance-laboratory",
    "title": "String performance laboratory",
    "description": "Compare concatenation, StringBuilder and StringBuffer using controlled workloads; distinguish warm-up effects from real measurements.",
    "group": "level-4-integrated-mini-projects"
  }
]

export const challenges: OutputChallenge[] = [
  {
    "id": "string-immutability",
    "title": "String immutability",
    "code": "String s = \"Java\";\ns.concat(\" Rocks\");\nSystem.out.println(s);",
    "output": "Java",
    "explanation": "The return from concat is ignored, so s still points at its original immutable value.",
    "sectionAnchor": "section-5-3"
  },
  {
    "id": "literal-identity",
    "title": "Literal identity",
    "code": "String a = \"Java\";\nString b = \"Ja\" + \"va\";\nSystem.out.println(a == b);",
    "output": "true",
    "explanation": "Compile-time String constants are interned.",
    "sectionAnchor": "section-5-4"
  },
  {
    "id": "runtime-concatenation",
    "title": "Runtime concatenation",
    "code": "String a = \"Java\";\nString part = \"Ja\";\nString b = part + \"va\";\nSystem.out.println(a == b);",
    "output": "false",
    "explanation": "The reassigned-capable variable prevents constant folding as a constant expression. Runtime concatenation produces a distinct String.",
    "sectionAnchor": "section-5-4"
  },
  {
    "id": "new-string",
    "title": "New String",
    "code": "String a = \"Java\";\nString b = new String(\"Java\");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));",
    "output": "false\ntrue",
    "explanation": "Explicit new creates a distinct object with equal text.",
    "sectionAnchor": "section-5-4"
  },
  {
    "id": "concatenation-order",
    "title": "Concatenation order",
    "code": "System.out.println(10 + 20 + \"A\");\nSystem.out.println(\"A\" + 10 + 20);",
    "output": "30A\nA1020",
    "explanation": "Addition associates left to right. With String on either side, the operation concatenates.",
    "sectionAnchor": "section-5-7"
  },
  {
    "id": "substring-boundaries",
    "title": "Substring boundaries",
    "code": "String s = \"Programming\";\nSystem.out.println(s.substring(0, 7));",
    "output": "Program",
    "explanation": "Indices 0 through 6 are included and 7 is excluded.",
    "sectionAnchor": "section-5-6"
  },
  {
    "id": "builder-aliasing",
    "title": "Builder aliasing",
    "code": "StringBuilder a = new StringBuilder(\"Java\");\nStringBuilder b = a;\nb.append(\" Rocks\");\nSystem.out.println(a);",
    "output": "Java Rocks",
    "explanation": "a and b point to the same mutable builder.",
    "sectionAnchor": "section-5-8"
  },
  {
    "id": "builder-equality",
    "title": "Builder equality",
    "code": "StringBuilder a = new StringBuilder(\"Java\");\nStringBuilder b = new StringBuilder(\"Java\");\nSystem.out.println(a.equals(b));",
    "output": "false",
    "explanation": "StringBuilder inherits identity-based equals from Object.",
    "sectionAnchor": "section-5-8"
  },
  {
    "id": "unicode-length",
    "title": "Unicode length",
    "code": "String s = \"😀\";\nSystem.out.println(s.length());\nSystem.out.println(s.codePointCount(0, s.length()));",
    "output": "2\n1",
    "explanation": "The emoji is one supplementary code point encoded by two UTF-16 units.",
    "sectionAnchor": "section-5-10"
  },
  {
    "id": "integer-cache-boundary",
    "title": "Integer cache boundary",
    "code": "Integer a = 127;\nInteger b = 127;\nInteger c = 128;\nInteger d = 128;\nSystem.out.println(a == b);\nSystem.out.println(c == d);",
    "output": "true\nfalse",
    "explanation": "127 is inside the guaranteed range. The second line is typical with the default HotSpot cache; larger configured caches may return true.",
    "sectionAnchor": "section-5-16"
  },
  {
    "id": "wrapper-and-primitive-comparison",
    "title": "Wrapper and primitive comparison",
    "code": "Integer a = 1000;\nint b = 1000;\nSystem.out.println(a == b);",
    "output": "true",
    "explanation": "The wrapper is unboxed for comparison with the primitive.",
    "sectionAnchor": "section-5-16"
  },
  {
    "id": "null-unboxing",
    "title": "Null unboxing",
    "code": "Integer number = null;\nSystem.out.println(number + 10);",
    "output": "NullPointerException",
    "explanation": "Arithmetic requires unboxing the null Integer.",
    "sectionAnchor": "section-5-17"
  },
  {
    "id": "boolean-parsing",
    "title": "Boolean parsing",
    "code": "System.out.println(Boolean.parseBoolean(\"yes\"));\nSystem.out.println(Boolean.parseBoolean(\"TRUE\"));",
    "output": "false\ntrue",
    "explanation": "Only case-insensitive true counts as true.",
    "sectionAnchor": "section-5-14"
  },
  {
    "id": "parsing-overflow",
    "title": "Parsing overflow",
    "code": "int x = Integer.parseInt(\"2147483648\");\nSystem.out.println(x);",
    "output": "NumberFormatException",
    "explanation": "The value exceeds Integer.MAX_VALUE.",
    "sectionAnchor": "section-5-14"
  },
  {
    "id": "generic-invariance",
    "title": "Generic invariance",
    "code": "List<Integer> ints = new ArrayList<>();\nList<Number> nums = ints;",
    "output": "Compilation error",
    "explanation": "List<Integer> is invariant with respect to List<Number>.",
    "sectionAnchor": "section-5-22"
  },
  {
    "id": "upper-bounded-wildcard",
    "title": "Upper-bounded wildcard",
    "code": "List<? extends Number> nums =\n    new ArrayList<Integer>();\nnums.add(10);",
    "output": "Compilation error",
    "explanation": "The unknown captured subtype might not accept Integer.",
    "sectionAnchor": "section-5-23"
  },
  {
    "id": "lower-bounded-wildcard",
    "title": "Lower-bounded wildcard",
    "code": "List<? super Integer> nums =\n    new ArrayList<Number>();\nnums.add(10);\nSystem.out.println(nums.get(0));",
    "output": "10",
    "explanation": "The lower bound permits inserting an Integer. A read can be used as Object.",
    "sectionAnchor": "section-5-23"
  },
  {
    "id": "type-erasure",
    "title": "Type erasure",
    "code": "List<String> a = new ArrayList<>();\nList<Integer> b = new ArrayList<>();\nSystem.out.println(a.getClass() == b.getClass());",
    "output": "true",
    "explanation": "Both instances have runtime class ArrayList.",
    "sectionAnchor": "section-5-25"
  },
  {
    "id": "generic-overload-clash",
    "title": "Generic overload clash",
    "code": "void show(List<String> a) {}\nvoid show(List<Integer> a) {}",
    "output": "Compilation error",
    "explanation": "Both signatures erase to show(List).",
    "sectionAnchor": "section-5-26"
  },
  {
    "id": "generic-instance-creation",
    "title": "Generic instance creation",
    "code": "class Factory<T> {\n    T create() {\n        return new T();\n    }\n}",
    "output": "Compilation error",
    "explanation": "Java cannot instantiate a type variable directly.",
    "sectionAnchor": "section-5-26"
  }
]

export const assignmentInstruction = "Complete these exercises to strengthen your coding skills rather than relying only on theoretical definitions."
