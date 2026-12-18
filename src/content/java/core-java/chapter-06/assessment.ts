import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-6-interview-01-what-is-an-exception-in-java",
    "question": "What is an exception in Java?",
    "answer": "A throwable object carrying information about an abnormal condition. Throwing it interrupts normal execution until a compatible handler is found or the invocation chain terminates.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-interview-02-what-is-the-difference-between-an-exception-and-an-error",
    "question": "What is the difference between an Exception and an Error?",
    "answer": "Exception and Error are separate branches of Throwable. Exception covers many application failure conditions, while Error generally describes serious runtime or environment conditions that ordinary recovery is not designed to handle.",
    "sectionAnchor": "section-6-2"
  },
  {
    "id": "java-core-6-interview-03-what-are-checked-exceptions",
    "question": "What are checked exceptions?",
    "answer": "Checked exceptions are Throwable types except those in the RuntimeException and Error branches. The compiler requires code to catch or declare checked exceptions that can escape.",
    "sectionAnchor": "section-6-3"
  },
  {
    "id": "java-core-6-interview-04-do-checked-exceptions-occur-at-compile-time",
    "question": "Do checked exceptions occur at compile time?",
    "answer": "No. They are thrown while the program executes. javac checks the possibility at compile time and enforces the catch-or-declare obligation.",
    "sectionAnchor": "section-6-3"
  },
  {
    "id": "java-core-6-interview-05-can-unchecked-exceptions-be-caught",
    "question": "Can unchecked exceptions be caught?",
    "answer": "Yes. A catch block can catch an unchecked exception using a compatible type, for example catch (NumberFormatException e). The compiler simply does not require it.",
    "sectionAnchor": "section-6-3"
  },
  {
    "id": "java-core-6-interview-06-does-catch-exception-e-catch-outofmemoryerror",
    "question": "Does catch(Exception e) catch OutOfMemoryError?",
    "answer": "No. OutOfMemoryError extends Error, which is a separate branch from Exception. It can be matched by Error or Throwable handlers, although useful recovery may be difficult.",
    "sectionAnchor": "section-6-4"
  },
  {
    "id": "java-core-6-interview-07-what-happens-when-integer-division-uses-a-zero-divisor",
    "question": "What happens when integer division uses a zero divisor?",
    "answer": "The integer division operation throws ArithmeticException when the divisor is zero. The surrounding expression completes abruptly and an applicable handler can run.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-interview-08-does-floating-point-division-by-zero-throw-arithmeticexception",
    "question": "Does floating-point division by zero throw ArithmeticException?",
    "answer": "No. IEEE 754 floating-point division by zero produces signed infinity for a nonzero numerator or NaN for zero divided by zero.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-interview-09-can-we-have-multiple-catch-blocks",
    "question": "Can we have multiple catch blocks?",
    "answer": "Yes. A try statement can have several catch clauses. The first compatible handler is selected for the thrown object.",
    "sectionAnchor": "section-6-6"
  },
  {
    "id": "java-core-6-interview-10-why-must-a-subclass-catch-appear-before-its-superclass-catch",
    "question": "Why must a subclass catch appear before its superclass catch?",
    "answer": "A superclass catch also matches its applicable subtypes. Placing it first would make a later catch for that subtype unreachable, so the compiler rejects that order.",
    "sectionAnchor": "section-6-6"
  },
  {
    "id": "java-core-6-interview-11-can-multi-catch-contain-ioexception-and-filenotfoundexception-together",
    "question": "Can multi-catch contain IOException and FileNotFoundException together?",
    "answer": "No. FileNotFoundException is a subtype of IOException. Alternatives in one multi-catch cannot be related by subtype inheritance; catch IOException or use distinct compatible handlers.",
    "sectionAnchor": "section-6-6"
  },
  {
    "id": "java-core-6-interview-12-can-try-exist-without-catch",
    "question": "Can try exist without catch?",
    "answer": "Yes. A traditional try can use finally without catch. A try-with-resources statement can omit both catch and finally and still arrange for resource closure.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-interview-13-does-finally-always-execute",
    "question": "Does finally always execute?",
    "answer": "It normally runs when the associated try/catch completes, including a return or throw. Abrupt process termination or a path that never leaves the try can prevent execution.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-interview-14-what-happens-if-finally-contains-a-return",
    "question": "What happens if finally contains a return?",
    "answer": "A return in finally replaces an earlier pending return or thrown exception. For example, try returning 10 and finally returning 20 produces 20. Avoid this because it can hide failures.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-interview-15-what-is-the-difference-between-throw-and-throws",
    "question": "What is the difference between throw and throws?",
    "answer": "throw is a statement that initiates propagation of a throwable object. throws in a method declaration describes possible exceptions that may escape, especially checked exceptions.",
    "sectionAnchor": "section-6-8"
  },
  {
    "id": "java-core-6-interview-16-what-happens-when-throw-null-executes",
    "question": "What happens when throw null executes?",
    "answer": "Java throws NullPointerException because the supplied reference identifies no Throwable object. The throw statement completes abruptly.",
    "sectionAnchor": "section-6-8"
  },
  {
    "id": "java-core-6-interview-17-what-is-exception-propagation",
    "question": "What is exception propagation?",
    "answer": "When a method has no compatible handler for a thrown exception, its invocation completes abruptly and the exception is considered in its caller. This continues until a handler or thread boundary.",
    "sectionAnchor": "section-6-9"
  },
  {
    "id": "java-core-6-interview-18-what-is-stack-unwinding",
    "question": "What is stack unwinding?",
    "answer": "Stack unwinding removes active method frames as an exception propagates outward. Applicable finally blocks and resource cleanup execute as control leaves their scopes.",
    "sectionAnchor": "section-6-9"
  },
  {
    "id": "java-core-6-interview-19-how-can-you-create-a-custom-checked-exception",
    "question": "How can you create a custom checked exception?",
    "answer": "Declare a class extending Exception or another appropriate checked-exception type, then provide useful constructors. Code throwing it must satisfy the checked-exception rules.",
    "sectionAnchor": "section-6-10"
  },
  {
    "id": "java-core-6-interview-20-how-can-you-create-a-custom-unchecked-exception",
    "question": "How can you create a custom unchecked exception?",
    "answer": "Declare a subclass of RuntimeException, providing constructors for relevant messages and causes. Callers may catch it but are not forced to declare or handle it.",
    "sectionAnchor": "section-6-10"
  },
  {
    "id": "java-core-6-interview-21-what-is-exception-chaining",
    "question": "What is exception chaining?",
    "answer": "Chaining associates a higher-level exception with an underlying cause, usually by passing the original exception to a constructor. getCause retrieves that cause so diagnostics retain the original failure.",
    "sectionAnchor": "section-6-10"
  },
  {
    "id": "java-core-6-interview-22-can-an-overriding-method-declare-a-broader-checked-exception",
    "question": "Can an overriding method declare a broader checked exception?",
    "answer": "No. An override cannot broaden the checked exceptions permitted by the overridden contract. It can use a compatible subtype, and unchecked exceptions follow different declaration rules.",
    "sectionAnchor": "section-6-11"
  },
  {
    "id": "java-core-6-interview-23-can-an-overriding-method-declare-fewer-checked-exceptions",
    "question": "Can an overriding method declare fewer checked exceptions?",
    "answer": "Yes. An override can declare fewer checked exceptions, narrower allowed checked types, or no checked exceptions. This remains compatible with callers relying on the parent contract.",
    "sectionAnchor": "section-6-11"
  },
  {
    "id": "java-core-6-interview-24-what-is-try-with-resources",
    "question": "What is try-with-resources?",
    "answer": "A try statement declaring AutoCloseable resources automatically calls close on successfully initialized resources when control leaves the statement, even after a failure.",
    "sectionAnchor": "section-6-12"
  },
  {
    "id": "java-core-6-interview-25-in-which-order-are-multiple-resources-closed",
    "question": "In which order are multiple resources closed?",
    "answer": "Reverse order of successful initialization. If resources A and then B are opened, B is closed before A. This supports dependencies between resources.",
    "sectionAnchor": "section-6-12"
  },
  {
    "id": "java-core-6-interview-26-what-happens-if-both-processing-and-closing-throw-exceptions",
    "question": "What happens if both processing and closing throw exceptions?",
    "answer": "If the processing body throws and closing also throws, the body exception is normally propagated as primary and the close failure is stored as suppressed.",
    "sectionAnchor": "section-6-13"
  },
  {
    "id": "java-core-6-interview-27-what-is-the-difference-between-getcause-and-getsuppressed",
    "question": "What is the difference between getCause() and getSuppressed()?",
    "answer": "getCause identifies an underlying exception attached to explain the current one. getSuppressed returns secondary failures retained alongside the primary failure, such as a close failure in try-with-resources.",
    "sectionAnchor": "section-6-13"
  },
  {
    "id": "java-core-6-interview-28-does-creating-a-file-object-create-the-actual-file",
    "question": "Does creating a File object create the actual file?",
    "answer": "No. new File creates a Java pathname representation. The file system entry must be created by a file-creation or writing operation, subject to its options and permissions.",
    "sectionAnchor": "section-6-16"
  },
  {
    "id": "java-core-6-interview-29-what-is-the-difference-between-path-and-files",
    "question": "What is the difference between Path and Files?",
    "answer": "Path represents a filesystem path. Files is a utility class with static operations that act on paths, such as reading, writing, copying, moving and deleting.",
    "sectionAnchor": "section-6-17"
  },
  {
    "id": "java-core-6-interview-30-what-is-the-difference-between-absolute-and-relative-paths",
    "question": "What is the difference between absolute and relative paths?",
    "answer": "An absolute path has the information needed to resolve it from a filesystem root. A relative path is resolved against a current or chosen base directory, depending on the operation.",
    "sectionAnchor": "section-6-18"
  },
  {
    "id": "java-core-6-interview-31-what-is-the-difference-between-byte-and-character-streams",
    "question": "What is the difference between byte and character streams?",
    "answer": "Byte streams transfer raw bytes and suit arbitrary binary data. Character streams transfer characters, using encoding or decoding when they cross a byte-stream boundary.",
    "sectionAnchor": "section-6-20"
  },
  {
    "id": "java-core-6-interview-32-why-does-inputstream-read-return-int",
    "question": "Why does InputStream.read() return int?",
    "answer": "The int return type represents every unsigned byte value from 0 to 255 plus the special -1 end-of-stream signal. A byte alone cannot distinguish all those results.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-interview-33-what-does-bufferedreader-readline-return-at-eof",
    "question": "What does BufferedReader.readLine() return at EOF?",
    "answer": "It returns null after end of input when no characters remain for another line. An empty line returns the empty String, which is different from end-of-file.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-interview-34-why-should-a-binary-copy-use-write-buffer-0-bytesread",
    "question": "Why should a binary copy use write(buffer, 0, bytesRead)?",
    "answer": "A bulk read can fill only part of the buffer. Passing the reported count writes exactly the bytes newly read and avoids copying leftover bytes from earlier iterations.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-interview-35-what-is-the-purpose-of-buffering",
    "question": "What is the purpose of buffering?",
    "answer": "A buffer temporarily holds units of input or output so repeated small operations can be handled in memory and underlying I/O can occur in larger batches.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-interview-36-what-is-the-difference-between-flush-and-close",
    "question": "What is the difference between flush() and close()?",
    "answer": "flush pushes pending buffered output through the stream's documented boundary. close releases the owned stream resource and may flush first, depending on its contract. A flush alone need not guarantee durable storage.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-interview-37-what-does-inputstream-available-mean",
    "question": "What does InputStream.available() mean?",
    "answer": "available estimates how many bytes can be read or skipped without blocking, according to the stream implementation. It does not reliably report remaining file size or the total future input.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-interview-38-what-is-randomaccessfile",
    "question": "What is RandomAccessFile?",
    "answer": "RandomAccessFile provides file operations with a movable file pointer. You can seek to a byte offset and read or write there, enabling targeted updates of suitably designed binary formats.",
    "sectionAnchor": "section-6-22"
  },
  {
    "id": "java-core-6-interview-39-what-does-bytebuffer-flip-do",
    "question": "What does ByteBuffer.flip() do?",
    "answer": "flip sets the limit to the old position and resets position to zero, preparing a buffer containing newly written data for reading.",
    "sectionAnchor": "section-6-22"
  },
  {
    "id": "java-core-6-interview-40-what-is-serialization",
    "question": "What is serialization?",
    "answer": "Serialization encodes eligible object state into a transferable or storable representation. Java object deserialization reconstructs supported object relationships and state from that format.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-41-why-is-serializable-called-a-marker-interface",
    "question": "Why is Serializable called a marker interface?",
    "answer": "Serializable declares no methods. Implementing it marks a type as eligible for Java's serialization mechanism under its rules, so serialization infrastructure can recognize the contract.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-42-are-static-fields-serialized-as-object-state",
    "question": "Are static fields serialized as object state?",
    "answer": "Static fields are associated with the class and are excluded from default serialized instance state. A deserialized object's class provides the static state of the current runtime.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-43-what-does-transient-do",
    "question": "What does transient do?",
    "answer": "transient marks an instance field to be omitted by default Java serialization. When ordinary serializable object state is reconstructed, omitted fields receive applicable default values unless custom handling restores them.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-44-what-is-serialversionuid",
    "question": "What is serialVersionUID?",
    "answer": "serialVersionUID is a version identifier included in the serialization compatibility protocol. A mismatching value can cause InvalidClassException, and declaring it explicitly lets a class control its intended compatibility identifier.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-45-why-is-native-deserialization-of-untrusted-data-dangerous",
    "question": "Why is native deserialization of untrusted data dangerous?",
    "answer": "Deserialization may construct complex object graphs and invoke class-specific behavior. Untrusted serialized input can trigger dangerous actions or resource exhaustion. Prefer an explicit validated data format for untrusted sources.",
    "sectionAnchor": "section-6-23"
  },
  {
    "id": "java-core-6-interview-46-why-is-garbage-collection-insufficient-for-closing-files",
    "question": "Why is garbage collection insufficient for closing files?",
    "answer": "Garbage collection reclaims unreachable Java memory at a nondeterministic time. An external file handle should be released when the operation finishes. Try-with-resources expresses that ownership boundary.",
    "sectionAnchor": "section-6-24"
  },
  {
    "id": "java-core-6-interview-47-how-would-you-safely-process-a-very-large-text-file",
    "question": "How would you safely process a very large text file?",
    "answer": "Open a buffered reader with the correct charset in try-with-resources, process one line or bounded chunk at a time, and handle malformed data and I/O failures. Avoid loading the entire file into memory if it is not necessary.",
    "sectionAnchor": "section-6-21"
  }
]

export const challenges = [
  {
    "id": "java-core-6-challenge-01-integer-division",
    "title": "Integer division",
    "code": "try {\nSystem.out.println(10 / 0);\nSystem.out.println(\"A\");\n} catch (ArithmeticException e) {\nSystem.out.println(\"B\");\n}\nSystem.out.println(\"C\");",
    "output": "B\nC",
    "explanation": "The division throws before printing 10 / 0. The matching catch prints B; execution then continues with C.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-challenge-02-floating-point-division",
    "title": "Floating-point division",
    "code": "System.out.println(10.0 / 0.0);\nSystem.out.println(0.0 / 0.0);",
    "output": "Infinity\nNaN",
    "explanation": "Floating-point division by positive zero produces positive infinity. Zero divided by zero produces NaN.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-challenge-03-catch-order",
    "title": "Catch order",
    "code": "try {\nInteger.parseInt(\"x\");\n} catch (Exception e) {\n} catch (NumberFormatException e) {\n}",
    "output": "Compilation error",
    "explanation": "The NumberFormatException catch is unreachable after the broader Exception catch.",
    "sectionAnchor": "section-6-6"
  },
  {
    "id": "java-core-6-challenge-04-finally-without-catch",
    "title": "Finally without catch",
    "code": "try {\nSystem.out.println(\"A\");\n} finally {\nSystem.out.println(\"B\");\n}",
    "output": "A\nB",
    "explanation": "A try statement may have finally without catch. The finally block runs after normal completion.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-challenge-05-return-value",
    "title": "Return value",
    "code": "static int test() {\nint x = 10;\ntry {\nreturn x;\n} finally {\nx = 20;\n}\n}",
    "output": "10",
    "explanation": "The return value is copied before finally runs. Reassigning x in finally does not change the pending primitive return value.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-challenge-06-return-in-finally",
    "title": "Return in finally",
    "code": "static int test() {\ntry {\nreturn 10;\n} finally {\nreturn 20;\n}\n}",
    "output": "20",
    "explanation": "The return from finally replaces the pending return from try; this pattern can also hide exceptions.",
    "sectionAnchor": "section-6-7"
  },
  {
    "id": "java-core-6-challenge-07-throwing-null",
    "title": "Throwing null",
    "code": "throw null;",
    "output": "NullPointerException",
    "explanation": "Throwing a null reference causes the JVM to throw NullPointerException.",
    "sectionAnchor": "section-6-8"
  },
  {
    "id": "java-core-6-challenge-08-unchecked-exception-declaration",
    "title": "Unchecked exception declaration",
    "code": "static void test() {\nthrow new IllegalArgumentException();\n}",
    "output": "Compiles",
    "explanation": "Unchecked exceptions do not have a catch-or-declare requirement.",
    "sectionAnchor": "section-6-3"
  },
  {
    "id": "java-core-6-challenge-09-checked-exception-declaration",
    "title": "Checked exception declaration",
    "code": "static void test() {\nthrow new IOException();\n}",
    "output": "Compilation error",
    "explanation": "IOException is checked and must be caught or declared in the method signature.",
    "sectionAnchor": "section-6-3"
  },
  {
    "id": "java-core-6-challenge-10-invalid-multi-catch",
    "title": "Invalid multi-catch",
    "code": "catch (IOException | FileNotFoundException e) {\n}",
    "output": "Compilation error",
    "explanation": "Multi-catch alternatives cannot have a subtype/supertype relationship.",
    "sectionAnchor": "section-6-6"
  },
  {
    "id": "java-core-6-challenge-11-overriding-contract",
    "title": "Overriding contract",
    "code": "class A {\nvoid run() throws IOException {}\n}\nclass B extends A {\nvoid run() throws Exception {}\n}",
    "output": "Compilation error",
    "explanation": "An overriding method cannot broaden the checked exception declared by its parent.",
    "sectionAnchor": "section-6-11"
  },
  {
    "id": "java-core-6-challenge-12-file-creation",
    "title": "File creation",
    "code": "File f = new File(\"fresh.txt\");\nSystem.out.println(f.exists());",
    "output": "false",
    "explanation": "Constructing File represents a pathname; it does not create the filesystem entry.",
    "sectionAnchor": "section-6-16"
  },
  {
    "id": "java-core-6-challenge-13-file-overwrite",
    "title": "File overwrite",
    "code": "Files.writeString(path, \"A\");\nFiles.writeString(path, \"B\");\nSystem.out.println(Files.readString(path));",
    "output": "B",
    "explanation": "Files.writeString defaults to create/truncate/write, so the second call replaces the first contents.",
    "sectionAnchor": "section-6-17"
  },
  {
    "id": "java-core-6-challenge-14-file-append",
    "title": "File append",
    "code": "Files.writeString(path, \"A\");\nFiles.writeString(path, \"B\", StandardOpenOption.APPEND);\nSystem.out.println(Files.readString(path));",
    "output": "AB",
    "explanation": "APPEND adds B after the existing A.",
    "sectionAnchor": "section-6-17"
  },
  {
    "id": "java-core-6-challenge-15-bytearrayinputstream",
    "title": "ByteArrayInputStream",
    "code": "var in = new ByteArrayInputStream(new byte[]{65, -1});\nSystem.out.println(in.read());\nSystem.out.println(in.read());\nSystem.out.println(in.read());",
    "output": "65\n255\n-1",
    "explanation": "read() returns unsigned byte values as int, then -1 at EOF.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-challenge-16-empty-line",
    "title": "Empty line",
    "code": "var r = new BufferedReader(new StringReader(\"\\n\"));\nSystem.out.println(r.readLine().isEmpty());\nSystem.out.println(r.readLine());",
    "output": "true\nnull",
    "explanation": "The first line is empty, and the next readLine() reaches EOF and returns null.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-challenge-17-buffer-position",
    "title": "Buffer position",
    "code": "ByteBuffer b = ByteBuffer.allocate(8);\nb.put((byte) 10);\nb.put((byte) 20);\nb.flip();\nSystem.out.println(b.position());\nSystem.out.println(b.limit());",
    "output": "0\n2",
    "explanation": "flip() sets position to zero and limit to the number of bytes written.",
    "sectionAnchor": "section-6-22"
  },
  {
    "id": "java-core-6-challenge-18-default-serialization",
    "title": "Default serialization",
    "code": "class Student implements Serializable {\ntransient int marks = 85;\nString name = \"Amit\";\n}\n// Serialize and deserialize an ordinary Student.",
    "output": "name = Amit\nmarks = 0",
    "explanation": "The non-transient instance field is restored. A transient int receives its default value; its initializer is not run during deserialization.",
    "sectionAnchor": "section-6-23"
  }
]

export const quiz = [
  {
    "id": "java-core-6-mcq-01-which-class-is-the-root-of-java-s-throwable-hierarchy",
    "question": "Which class is the root of Java's throwable hierarchy?",
    "options": [
      "Exception",
      "ObjectInputStream",
      "Throwable",
      "RuntimeException"
    ],
    "correct": 2,
    "explanation": "Throwable is the common superclass of Exception and Error. Java's throw and catch mechanism only works with Throwable objects.",
    "sectionAnchor": "section-6-2"
  },
  {
    "id": "java-core-6-mcq-02-which-is-a-checked-exception",
    "question": "Which is a checked exception?",
    "options": [
      "ArithmeticException",
      "IOException",
      "NullPointerException",
      "StackOverflowError"
    ],
    "correct": 1,
    "explanation": "IOException belongs to the checked branch of Exception. A call that can propagate it must satisfy catch-or-declare checking.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-03-which-class-is-not-caught-by-catch-exception-e",
    "question": "Which class is not caught by catch(Exception e)?",
    "options": [
      "IOException",
      "NumberFormatException",
      "ArithmeticException",
      "OutOfMemoryError"
    ],
    "correct": 3,
    "explanation": "OutOfMemoryError belongs to Error. A handler for Exception does not match it because Error is a separate Throwable branch.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-04-when-are-checked-exceptions-actually-thrown",
    "question": "When are checked exceptions actually thrown?",
    "options": [
      "Only during compilation",
      "During runtime execution",
      "Only during class generation",
      "Never"
    ],
    "correct": 1,
    "explanation": "Checked exceptions are thrown during execution. The compiler checks potential propagation of checked types before running the program.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-05-what-happens-to-the-remaining-try-statements-after-an-exception-is-thr",
    "question": "What happens to the remaining try statements after an exception is thrown?",
    "options": [
      "They always execute",
      "They are skipped for that execution",
      "They run twice",
      "They become finally statements"
    ],
    "correct": 1,
    "explanation": "The throw causes abrupt completion of the current execution path. Remaining statements are skipped while control searches for an appropriate handler.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-06-what-is-the-correct-order-for-related-catch-types",
    "question": "What is the correct order for related catch types?",
    "options": [
      "Superclass before subclass",
      "Subclass before superclass",
      "Alphabetical order",
      "Any order is always valid"
    ],
    "correct": 1,
    "explanation": "The subtype handler must come first so it can deal specifically with its exception. If the supertype came first, the compiler would reject the later unreachable catch.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-07-which-keyword-explicitly-throws-an-exception-object",
    "question": "Which keyword explicitly throws an exception object?",
    "options": [
      "throws",
      "throw",
      "catch",
      "final"
    ],
    "correct": 1,
    "explanation": "throw is an executable statement that initiates propagation using a throwable object.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-08-which-keyword-declares-exception-types-in-a-method-signature",
    "question": "Which keyword declares exception types in a method signature?",
    "options": [
      "throw",
      "finally",
      "throws",
      "extends"
    ],
    "correct": 2,
    "explanation": "throws communicates possible escaped exceptions in a method declaration, including checked types callers must handle or declare.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-09-what-occurs-when-an-exception-has-no-suitable-handler-in-the-current-m",
    "question": "What occurs when an exception has no suitable handler in the current method?",
    "options": [
      "The method restarts",
      "The exception may propagate to the caller",
      "The result becomes zero",
      "The exception is always ignored"
    ],
    "correct": 1,
    "explanation": "The runtime searches the current method for a matching handler. If none applies, that invocation ends abruptly and its caller is considered.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-10-can-a-child-override-declare-a-broader-checked-exception",
    "question": "Can a child override declare a broader checked exception?",
    "options": [
      "Yes",
      "No",
      "Only if the child is public",
      "Only if the parent is abstract"
    ],
    "correct": 1,
    "explanation": "A subclass override must preserve the parent method's checked exception contract. It may narrow the declared types or omit them.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-11-what-interface-is-required-for-an-ordinary-try-with-resources-resource",
    "question": "What interface is required for an ordinary try-with-resources resource?",
    "options": [
      "Runnable",
      "Comparable",
      "AutoCloseable",
      "Cloneable"
    ],
    "correct": 2,
    "explanation": "AutoCloseable defines close(), which try-with-resources invokes for successfully initialized resources as the statement is left.",
    "sectionAnchor": "section-6-10"
  },
  {
    "id": "java-core-6-mcq-12-resources-a-b-and-c-are-successfully-initialized-in-that-order-how-are",
    "question": "Resources A, B and C are successfully initialized in that order. How are they closed?",
    "options": [
      "A B C",
      "B A C",
      "C B A",
      "Random order"
    ],
    "correct": 2,
    "explanation": "Resources close in reverse declaration order, allowing B or C to depend on an earlier resource that remains open until afterward.",
    "sectionAnchor": "section-6-10"
  },
  {
    "id": "java-core-6-mcq-13-how-do-you-retrieve-suppressed-exceptions",
    "question": "How do you retrieve suppressed exceptions?",
    "options": [
      "getMessage()",
      "getCause()",
      "getSuppressed()",
      "getClass()"
    ],
    "correct": 2,
    "explanation": "Throwable.getSuppressed() exposes retained secondary exceptions, such as a close failure when a body failure is primary.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-14-does-new-file-notes-txt-create-a-disk-file",
    "question": "Does new File(\"notes.txt\") create a disk file?",
    "options": [
      "Yes",
      "No",
      "Only on Windows",
      "Only if static"
    ],
    "correct": 1,
    "explanation": "The File constructor creates a Java pathname representation. Creating or writing the real file requires a separate filesystem operation.",
    "sectionAnchor": "section-6-14"
  },
  {
    "id": "java-core-6-mcq-15-which-class-provides-readstring-copy-and-move",
    "question": "Which class provides readString(), copy() and move()?",
    "options": [
      "Integer",
      "Path",
      "Files",
      "Throwable"
    ],
    "correct": 2,
    "explanation": "java.nio.file.Files provides static operations on Path values, including readString, copy and move.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-16-what-is-the-return-value-of-inputstream-read-at-eof",
    "question": "What is the return value of InputStream.read() at EOF?",
    "options": [
      "0",
      "null",
      "-1",
      "255"
    ],
    "correct": 2,
    "explanation": "InputStream.read returns an int so it can represent the 256 byte values and the separate -1 end-of-stream signal.",
    "sectionAnchor": "section-6-1"
  },
  {
    "id": "java-core-6-mcq-17-which-is-most-suitable-for-reading-a-large-text-file-line-by-line",
    "question": "Which is most suitable for reading a large text file line by line?",
    "options": [
      "BufferedReader",
      "ObjectOutputStream",
      "File alone",
      "Integer"
    ],
    "correct": 0,
    "explanation": "BufferedReader reads text incrementally using buffering and can return one line at a time. Wrap it in try-with-resources to arrange closure.",
    "sectionAnchor": "section-6-14"
  },
  {
    "id": "java-core-6-mcq-18-what-does-bufferedreader-readline-return-for-an-empty-line",
    "question": "What does BufferedReader.readLine() return for an empty line?",
    "options": [
      "null",
      "-1",
      "An empty String",
      "IOException"
    ],
    "correct": 2,
    "explanation": "An empty line contains zero characters and yields an empty String. End-of-file with no further line returns null.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-mcq-19-which-class-converts-bytes-into-character-data",
    "question": "Which class converts bytes into character data?",
    "options": [
      "FileOutputStream",
      "InputStreamReader",
      "DataOutputStream",
      "StringBuffer"
    ],
    "correct": 1,
    "explanation": "InputStreamReader wraps a byte input stream and decodes its bytes into characters using an appropriate charset.",
    "sectionAnchor": "section-6-17"
  },
  {
    "id": "java-core-6-mcq-20-what-should-be-written-after-a-partial-buffer-read",
    "question": "What should be written after a partial buffer read?",
    "options": [
      "The entire buffer",
      "Only bytesRead bytes",
      "One byte regardless of input",
      "The previous buffer"
    ],
    "correct": 1,
    "explanation": "A read can fill only part of the byte array. Writing the reported bytesRead count avoids sending unused or stale buffer positions.",
    "sectionAnchor": "section-6-19"
  },
  {
    "id": "java-core-6-mcq-21-which-method-moves-a-randomaccessfile-pointer",
    "question": "Which method moves a RandomAccessFile pointer?",
    "options": [
      "flip()",
      "seek()",
      "intern()",
      "parseInt()"
    ],
    "correct": 1,
    "explanation": "seek(offset) sets the movable file pointer to the specified byte position so the next read or write starts there.",
    "sectionAnchor": "section-6-14"
  },
  {
    "id": "java-core-6-mcq-22-what-does-bytebuffer-clear-do",
    "question": "What does ByteBuffer.clear() do?",
    "options": [
      "Erases every byte",
      "Prepares the buffer for reuse",
      "Closes the file",
      "Frees the JVM heap"
    ],
    "correct": 1,
    "explanation": "ByteBuffer.clear sets position to zero and the limit to capacity. It prepares the buffer for writing without erasing previously stored bytes.",
    "sectionAnchor": "section-6-17"
  },
  {
    "id": "java-core-6-mcq-23-what-kind-of-interface-is-serializable",
    "question": "What kind of interface is Serializable?",
    "options": [
      "Functional interface",
      "Marker interface",
      "Abstract class",
      "Exception class"
    ],
    "correct": 1,
    "explanation": "Serializable is a marker because it declares no methods. The serialization mechanism recognizes its presence as eligibility information under its contract.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-mcq-24-which-keyword-excludes-a-field-from-default-serialization",
    "question": "Which keyword excludes a field from default serialization?",
    "options": [
      "final",
      "protected",
      "transient",
      "volatile"
    ],
    "correct": 2,
    "explanation": "Default serialization omits transient instance fields. On ordinary deserialization, omitted fields receive default values unless custom logic restores them.",
    "sectionAnchor": "section-6-21"
  },
  {
    "id": "java-core-6-mcq-25-what-is-the-preferred-resource-management-mechanism-for-an-owned-file-",
    "question": "What is the preferred resource-management mechanism for an owned file stream?",
    "options": [
      "Wait for garbage collection",
      "Use finalize()",
      "Try-with-resources",
      "Set the reference to null"
    ],
    "correct": 2,
    "explanation": "Try-with-resources calls close on owned streams when control leaves the statement on both normal and exceptional paths.",
    "sectionAnchor": "section-6-10"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "java-core-6-assignment-01-safe-division-calculator",
    "title": "Safe division calculator",
    "description": "Accept two integers and handle invalid input and a zero divisor.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-02-array-index-validation",
    "title": "Array index validation",
    "description": "Access an array safely and compare explicit range checking with catching an exception.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-03-multiple-catch-blocks",
    "title": "Multiple catch blocks",
    "description": "Handle NumberFormatException and ArithmeticException separately.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-04-finally-execution",
    "title": "Finally execution",
    "description": "Compare normal execution, an exception and a return from a try block.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-05-propagation-trace",
    "title": "Propagation trace",
    "description": "Build a four-method call chain and observe which methods complete abruptly.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-06-bytecode-inspection",
    "title": "Bytecode inspection",
    "description": "Compile the original division-by-zero example and inspect the exception table using javap - c.",
    "difficulty": "Beginner",
    "group": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-assignment-07-custom-exception",
    "title": "Custom exception",
    "description": "Create InvalidAgeException or InvalidMarksException with meaningful messages.",
    "difficulty": "Beginner",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-08-exception-chaining",
    "title": "Exception chaining",
    "description": "Wrap an IOException while preserving the original cause.",
    "difficulty": "Beginner",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-09-overriding-rules",
    "title": "Overriding rules",
    "description": "Experiment with narrower, broader and unrelated checked exception declarations.",
    "difficulty": "Beginner",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-10-custom-autocloseable-resource",
    "title": "Custom AutoCloseable resource",
    "description": "Build a resource that reports when it opens and closes.",
    "difficulty": "Beginner",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-11-suppressed-exceptions",
    "title": "Suppressed exceptions",
    "description": "Make both the processing body and two closing operations fail; inspect all exceptions.",
    "difficulty": "Beginner",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-12-resource-initialization-failure",
    "title": "Resource initialization failure",
    "description": "Simulate failure when constructing the second resource and observe closing of the first.",
    "difficulty": "Intermediate",
    "group": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-assignment-13-file-metadata-viewer",
    "title": "File metadata viewer",
    "description": "Display name, size, type and absolute path.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-14-directory-creator",
    "title": "Directory creator",
    "description": "Create nested directories using Files.createDirectories().",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-15-text-file-editor",
    "title": "Text file editor",
    "description": "Implement overwrite and append modes.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-16-binary-file-copier",
    "title": "Binary file copier",
    "description": "Copy an image or PDF using a reusable byte buffer and verify the bytes match.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-17-unicode-text-writer",
    "title": "Unicode text writer",
    "description": "Save English, Marathi and emoji text using UTF-8 and read it back.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-18-line-counter",
    "title": "Line counter",
    "description": "Count lines in a large file using BufferedReader.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-19-directory-tree-viewer",
    "title": "Directory tree viewer",
    "description": "List nested directories using Files.walk() and close the returned stream.",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-20-random-access-binary-records",
    "title": "Random-access binary records",
    "description": "Store integers and update a selected value using seek().",
    "difficulty": "Intermediate",
    "group": "File operations 0/8"
  },
  {
    "id": "java-core-6-assignment-21-buffered-i-o-experiment",
    "title": "Buffered I/O experiment",
    "description": "Compare single-byte and buffered file copying under a controlled workload.",
    "difficulty": "Intermediate",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-22-data-stream-records",
    "title": "Data stream records",
    "description": "Store and restore typed primitive fields in a defined order.",
    "difficulty": "Intermediate",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-23-serialization-laboratory",
    "title": "Serialization laboratory",
    "description": "Serialize a trusted local object and investigate transient fields.",
    "difficulty": "Advanced",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-24-serialization-compatibility",
    "title": "Serialization compatibility",
    "description": "Change a demo class's serialVersionUID and observe the resulting failure.",
    "difficulty": "Advanced",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-25-filechannel-exercise",
    "title": "FileChannel exercise",
    "description": "Copy a file using ByteBuffer and inspect position and limit changes.",
    "difficulty": "Advanced",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-26-resource-leak-investigation",
    "title": "Resource leak investigation",
    "description": "Compare a correctly closed stream loop with a carefully bounded local resource-retention experiment.",
    "difficulty": "Advanced",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-27-safe-report-publication",
    "title": "Safe report publication",
    "description": "Write to a temporary file and replace an existing report only after successful completion.",
    "difficulty": "Advanced",
    "group": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-assignment-28-studentfileapp-extension",
    "title": "StudentFileApp extension",
    "description": "Accept student IDs, reject duplicates and implement clear command-line exit codes.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-6-assignment-29-log-analyzer",
    "title": "Log analyzer",
    "description": "Read a large log file line by line and summarize error categories.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-6-assignment-30-configuration-loader",
    "title": "Configuration loader",
    "description": "Load a local configuration file and distinguish missing, malformed and invalid values.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-6-assignment-31-backup-utility",
    "title": "Backup utility",
    "description": "Copy selected files into a backup directory and report individual failures.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  },
  {
    "id": "java-core-6-assignment-32-file-integrity-verifier",
    "title": "File integrity verifier",
    "description": "Calculate and compare SHA-256 hashes using incremental byte reads.",
    "difficulty": "Advanced",
    "group": "Mini-project extensions 0/5"
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "java-core-6-group-1",
    "title": "Exception fundamentals 0/6"
  },
  {
    "id": "java-core-6-group-2",
    "title": "Advanced exception handling 0/6"
  },
  {
    "id": "java-core-6-group-3",
    "title": "File operations 0/8"
  },
  {
    "id": "java-core-6-group-4",
    "title": "Advanced I/O and reliability 0/7"
  },
  {
    "id": "java-core-6-group-5",
    "title": "Mini-project extensions 0/5"
  }
]

const assessment: Assessment = { interview, challenges, quiz, assignments, assignmentGroups, assignmentInstruction: "Answers shown for collapsed questions and output challenges are reconstructed from Java semantics because the PDF export retained prompts but omitted reveal state." }
export default assessment
