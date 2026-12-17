// Question and option wording is transcribed from PDF pages 92–95.
// Answers, scoring keys, and explanations are supplementary.

export const interview = [
  {
    id: 'platform-independent',
    question: 'Why is Java platform-independent?',
    answer: 'The Java compiler normally emits a standardized class-file format with JVM bytecode. The same class file can run on compatible JVM implementations for different platforms. The runtime version, dependent libraries, and any native binaries still need to match the host.',
  },
  {
    id: 'platform-specific-jvm',
    question: 'Is JVM platform-independent?',
    answer: 'The JVM specification is shared across platforms, and JVM implementations are built for particular operating systems and processor architectures. Those platform-specific implementations execute the same standardized bytecode.',
  },
  {
    id: 'jdk-jre-jvm',
    question: 'What is the difference between JDK, JRE and JVM?',
    answer: 'The JVM loads and executes class files. A Java runtime combines the VM with libraries and supporting runtime components. A JDK provides the runtime and development tools such as javac, javap and jar. Modern JDK distributions differ in packaging, so the logical roles do not require a separate JRE product or a jre subdirectory.',
  },
  {
    id: 'compiled-or-interpreted',
    question: 'Is Java a compiled or interpreted language?',
    answer: 'The conventional pipeline compiles Java source to bytecode with javac. A JVM can interpret bytecode, compile some code to machine instructions at runtime using JIT, or use both. HotSpot commonly combines interpretation and JIT compilation.',
  },
  {
    id: 'static-main',
    question: 'Why is the conventional main method static?',
    answer: 'With the conventional Java 17 entry point public static void main(String[] args), the launcher can invoke the method on the class before any object of that class exists. Some newer Java releases provide additional entry-point forms.',
  },
  {
    id: 'multiple-classes',
    question: 'Can a Java program contain multiple classes in one file?',
    answer: 'Yes. A conventional javac source file can declare more than one top-level class. A public top-level class must match the file name, and additional package-private top-level classes can coexist. For example, compiling Home.java with top-level Home, Student and Teacher can emit three class files.',
  },
  {
    id: 'bytecode',
    question: 'What is bytecode?',
    answer: 'Bytecode is the instruction encoding the JVM understands. An applicable method stores its bytecode in a class-file Code attribute. Instructions such as iload_0 and iadd describe operations on JVM locals and the operand stack.',
  },
  {
    id: 'loading-initialization',
    question: 'What is the difference between class loading and initialization?',
    answer: 'Loading finds or builds the runtime representation of a class from its binary definition. Linking verifies and prepares it, and resolves symbolic references as permitted. Initialization runs the relevant static initializers when triggered by active use. A class can be loaded and remain uninitialized.',
  },
  {
    id: 'heap-stack',
    question: 'What is the difference between heap and stack?',
    answer: 'The shared heap is the logical area for objects and arrays. Each JVM thread has a stack of frames for method invocations, including local variables and operand stacks. A frame can contain a reference to an object in the heap. Frame removal and object reclamation are separate events.',
  },
  {
    id: 'purpose-of-jit',
    question: 'What is the purpose of JIT?',
    answer: 'The Just-In-Time compiler generates machine code while the JVM runs. It can use runtime profiles to choose and optimize frequently executed code. HotSpot trades off compilation cost, startup time and longer-running performance.',
  },
  {
    id: 'gc-memory-leaks',
    question: 'Does garbage collection prevent every memory leak?',
    answer: 'No. A collector can reclaim unreachable objects, while a reachable object can remain in memory long after the application needs it. Growing a static cache without eviction is one example. Resources such as files also need the appropriate explicit lifetime handling.',
  },
  {
    id: 'pure-object-orientation',
    question: 'Why is Java not purely object-oriented?',
    answer: 'Java has primitive values such as int, double and boolean that are distinct from objects. Its static fields and methods also belong to classes and can be used without an instance. Wrapper classes such as Integer are objects that represent primitive values.',
  },
  {
    id: 'multiple-threads',
    question: 'What happens when two JVM threads execute different methods?',
    answer: 'Each thread has its own JVM stack, invocation frames and PC register. Their execution can proceed independently. They also share heap objects and class-level structures, so code that shares mutable data may need synchronization or another safe coordination mechanism.',
  },
  {
    id: 'path-classpath',
    question: 'What is the difference between PATH and CLASSPATH?',
    answer: 'The operating system uses PATH to find commands like java and javac. Java tools use the classpath to locate application classes and library JARs. Set it explicitly with -cp when launching or compiling. Windows separates classpath entries with a semicolon, and Linux and macOS use a colon.',
  },
  {
    id: 'jar-file',
    question: 'What is a JAR file?',
    answer: 'A Java Archive is ZIP-based and can group classes, resources and metadata. Library JARs provide classes for other code. An executable JAR typically identifies its entry point with Main-Class in META-INF/MANIFEST.MF and can be launched with java -jar.',
  },
  {
    id: 'java-17-java-21',
    question: 'Can Java 17 execute Java 21 class files?',
    answer: 'An ordinary Java 21 class file has major version 65. Java 17 supports through 61 and rejects 65 with UnsupportedClassVersionError. Compile for Java 17 using javac --release 17 when the source and dependencies support that target.',
  },
];

export const quiz = [
  {
    id: 'source-to-bytecode',
    question: 'Which component converts Java source code into bytecode?',
    options: ['JVM', 'javac', 'JIT compiler', 'Class loader'],
    correct: 1,
    explanation: 'javac reads Java source and emits class files with bytecode. The JVM executes it, its class loaders make class definitions available, and a JIT compiler produces native machine code.',
  },
  {
    id: 'portable-component',
    question: 'Which component is normally platform-independent?',
    options: ['JVM binary', 'Operating system', 'Java bytecode', 'Native machine code'],
    correct: 2,
    explanation: 'Java bytecode uses a standardized instruction set and class-file format for compatible JVMs. Operating systems, JVM binaries and native instructions depend on the host platform.',
  },
  {
    id: 'shared-memory',
    question: 'Which memory area is shared between JVM threads?',
    options: ['JVM stack', 'PC register', 'Heap', 'Method invocation frame'],
    correct: 2,
    explanation: 'Threads share the heap used for objects and arrays. Each JVM thread has its own stack and PC register, and its invocation frames belong to its stack.',
  },
  {
    id: 'javap-c',
    question: 'What does javap -c display?',
    options: ['Source code', 'Bytecode instructions', 'CPU temperature', 'Heap usage'],
    correct: 1,
    explanation: 'javap is a class-file disassembler. Its -c option shows bytecode instructions for methods with code, such as iload_0 and ireturn.',
  },
  {
    id: 'prepare-static',
    question: 'Which operation gives an ordinary static int field its initial default value of zero?',
    options: ['Preparation', 'Resolution', 'Garbage collection', 'JIT compilation'],
    correct: 0,
    explanation: 'Preparation creates class-level storage with default values, including 0 for an ordinary static int. An explicit initializer such as static int count = 25 takes effect during initialization.',
  },
  {
    id: 'printstream',
    question: 'Why does System.out.println() work?',
    options: ['out is a class', 'println is a System constructor', 'System.out refers to a PrintStream object', 'System is an interface'],
    correct: 2,
    explanation: 'System is a class, out is a static field of type PrintStream, and println() calls an instance method on its object.',
  },
  {
    id: 'reachable-alias',
    question: 'What happens when a reference is assigned null but another live reference still points to the object?',
    options: ['Object is deleted immediately', 'Object remains reachable', 'JVM shuts down', 'Object moves to stack'],
    correct: 1,
    explanation: 'The second reference still reaches the same object. Assigning null clears one reference and leaves the object reachable through the remaining reference.',
  },
  {
    id: 'jar-tool',
    question: 'Which tool creates JAR archives?',
    options: ['javac', 'java', 'jdb', 'jar'],
    correct: 3,
    explanation: 'Use jar --create to build an archive. javac compiles, java launches a program, and jdb is a debugger.',
  },
  {
    id: 'major-version',
    question: 'What is the major class-file version of Java 17?',
    options: ['52', '55', '61', '65'],
    correct: 2,
    explanation: 'Java 17 uses major version 61. The other listed numbers correspond to Java 8 (52), Java 11 (55), and Java 21 (65).',
  },
  {
    id: 'jit-output',
    question: 'What does the JIT compiler generate?',
    options: ['Java source code', 'HTML files', 'Native machine code', 'JAR metadata'],
    correct: 2,
    explanation: 'At runtime, a JIT compiler can translate frequently executed bytecode into native machine code for the host CPU.',
  },
];

// The nine practical lab labels and instructions are transcribed from page 96.
export const assignments = [
  { id: 'environment-setup', title: 'Environment setup', description: 'Install a JDK and verify java and javac versions.' },
  { id: 'manual-compilation', title: 'Manual compilation', description: 'Create Home.java, compile it and execute it without using an IDE.' },
  { id: 'multiple-classes', title: 'Multiple classes', description: 'Create three top-level classes in one source file and examine the generated class files.' },
  { id: 'command-line-arguments', title: 'Command-line arguments', description: 'Accept your name and two other arguments through main().' },
  { id: 'bytecode-inspection', title: 'Bytecode inspection', description: 'Create addition, subtraction and multiplication methods and examine them using javap -c.' },
  { id: 'class-initialization', title: 'Class initialization', description: 'Create two helper classes containing static initialization blocks and predict their execution order.' },
  { id: 'version-compatibility', title: 'Version compatibility', description: 'Use --release 17 with a newer JDK and inspect the generated major version.' },
  { id: 'jar-packaging', title: 'JAR packaging', description: 'Package a program into an executable JAR and launch it.' },
  { id: 'debugging', title: 'Debugging', description: 'Intentionally introduce a compilation error, runtime exception and logical error, then fix each.' },
];
