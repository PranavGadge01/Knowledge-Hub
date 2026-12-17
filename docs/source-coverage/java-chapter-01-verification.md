# Java Master Notes source verification

The runs below were made in isolated directories. The original PDF makes its own verification claims, which are identified separately. The Java 17 target and the version of the runtime actually used are recorded in each section.

## Handbook Guide Spring Boot example

The four downloadable Java files and their POM were copied to an isolated temporary directory. Apache Maven 3.9.16 built the project with Oracle JDK 24.0.2.

```bash
mvn -B -q -f pom.xml package
java -jar target/dependency-injection-1.0.0.jar
javap -verbose target/classes/notes/example/di/Application.class
```

The Spring Boot 3.5.16 application exited successfully after printing `Petrol engine started`. The built application class reported major version 61, the Java 17 class-file target. Startup logging preceded the application output. The execution environment used JDK 24.0.2.

## Core Java examples in sections 1.2–1.6

Actual environment was Oracle JDK 24.0.2 on Windows, with HotSpot 64-Bit Server VM build 24.0.2+12-54. Each source was copied to its own temporary directory and compiled with `javac --release 17`. The generated class-file headers all reported major version 61. The runtime used for these executions was Java 24, and compilation targeted Java 17 APIs and class-file format. To use the launcher's default current-directory classpath, the inherited `CLASSPATH` was omitted only inside these isolated subprocesses.

The source export describes its own Java environment and testing separately. The commands and results below were observed from the local fixtures in this repository.

| Program directory | Compile | Run | Actual result |
| --- | --- | --- | --- |
| `java-se` | `javac --release 17 Main.java` | `java Main` | Exit 0. Standard output `Hello Java\n`. |
| `robustness` | `javac --release 17 Main.java` | `java Main` | Exit 0. Standard output `Cannot divide by zero\nProgram continues\n`. |
| `reflection` | `javac --release 17 ReflectionDemo.java` | `java ReflectionDemo` | Exit 0. Standard output `java.lang.String\n`. The source is a two-line snippet. This file adds the runnable wrapper and checked exception declaration. |
| `hello` | `javac --release 17 Home.java` | `java Home` | Exit 0. Standard output `Hello Java\n`. |
| `arguments` | `javac --release 17 Home.java` | `java Home Java Spring` | Exit 0. Standard output `Java\nSpring\n`. |
| `arguments` | same compilation | `java Home Java` | Exit 1. Standard output `Java\n`. Standard error shows `java.lang.ArrayIndexOutOfBoundsException: Index 1 out of bounds for length 1` at `Home.main(Home.java:4)`. |
| `arguments` | same compilation | `java Home` | Exit 1. Empty standard output. Standard error shows `java.lang.ArrayIndexOutOfBoundsException: Index 0 out of bounds for length 0` at `Home.main(Home.java:3)`. |
| `arguments` | same compilation | `java Home "" Spring` | Exit 0. Standard output `\nSpring\n`. The subprocess supplied an empty first argument directly. |
| `arguments` | same compilation | `java Home Java Spring ignored` | Exit 0. Standard output `Java\nSpring\n`. |
| `arguments-safe` | `javac --release 17 Home.java` | `java Home Java` | Exit 0. Standard output `Usage: java Home <first> <second>\n`. This guarded example is supplementary. |
| `arguments-safe` | same compilation | `java Home "" Spring` | Exit 0. Standard output `\nSpring\n`. The subprocess supplied an empty first argument directly. |
| `print-stream` | `javac --release 17 Home.java` | `java Home` | Exit 0. Standard output `Hello Java\n`. |
| `student` | `javac --release 17 Student.java` | Class declaration has no entry point. | Compilation passed and produced `Student.class`. |
| `multiple-classes` | `javac --release 17 Home.java` | `java Home` | Exit 0. Standard output `Hello\n`. The directory contained exactly `Home.class`, `Student.class`, and `Teacher.class` after compilation. |

Here `\n` represents a new line after normalizing the Windows line separator. All successful runs produced empty standard error. The C allocation example, primitive and wrapper example, and raw reachability statements are illustrative snippets.

## JVM and tooling examples in sections 1.7–1.14

The workbench ran Oracle JDK `24.0.2+12-54` with Java HotSpot 64-Bit Server VM and `javac 24.0.2`. Each example was copied to a separate temporary directory on Windows, compiled with `javac --release 17`, and executed in that directory with a process-local `CLASSPATH=.` so the host's custom classpath did not affect lookup. All commands below exited successfully. The `--release 17` flag sets the source and class-file target. The actual runtime in this verification was JDK 24.

| File | Compilation | Execution | Observed stdout | Result |
| --- | --- | --- | --- | --- |
| `compilation-home/Home.java` | `javac --release 17 Home.java` | `java Home` | `Hello Java` | Pass |
| `stack-demo/Demo.java` | `javac --release 17 Demo.java` | `java Demo` | `30` | Pass |
| `load-demo/LoadDemo.java` | `javac --release 17 LoadDemo.java` | `java LoadDemo` | `Main started`, `Helper initialized`, `Hello from Helper`, `Hello from Helper` on four lines | Pass |
| `loader-demo/LoaderDemo.java` | `javac --release 17 LoaderDemo.java` | `java LoaderDemo` | `null`, `jdk.internal.loader.ClassLoaders$PlatformClassLoader@2b2fa4f7`, `jdk.internal.loader.ClassLoaders$AppClassLoader@11a4022a` on three lines | Pass. Hash suffixes vary. |
| `bytecode-demo/BytecodeDemo.java` | `javac --release 17 BytecodeDemo.java` | `java BytecodeDemo` | `30` | Pass |
| `preview-hello-world/HelloWorld.java` | `javac --release 17 HelloWorld.java` | `java HelloWorld` | `Hello, World` | Pass. Program transcribed from the Chapter 2 preview raster, with Java double quotes. |

`javap -c BytecodeDemo` reported the following instructions for `add`.

```text
0: iload_0
1: iload_1
2: iadd
3: ireturn
```

`javap -verbose Home` reported `major version: 61`. In the same sandbox directory, `jar --create --file hello.jar --main-class Home Home.class` built the archive, `java -jar hello.jar` printed `Hello Java`, and `jar --list --file hello.jar` listed `META-INF/`, `META-INF/MANIFEST.MF` and `Home.class` in that order.

The export's separate verification statement on page 97 describes OpenJDK 21 using Java 17 compatibility on the Hello Java, bytecode, class-initialization and executable JAR demonstrations. Illustrative JNI and framework annotation fragments and the intentionally broken debugging examples are educational snippets.

## Handbook Guide browser checks

All five Guide cases passed in Chromium. The checks exercised the three simulated engine outputs and reset, the original DI question and reconstructed feedback, keyboard switching and a downloadable Java source file, the syllabus filters, and the direct roadmap link to chapter 36.

The Guide rendered in light and dark at 375, 768, 1024, 1440 and 1920 CSS pixels without page-level horizontal overflow or uncaught errors. The DI and food-delivery diagrams were visually inspected in both themes at mobile and desktop widths.

## Application checks

The production frontend build completed. The optional Express server returned the app shell for `/`, the roadmap, and a direct practice-mode chapter route. An unknown JavaScript asset returned 404. A production Chromium smoke check covered a direct chapter section link, the reachability simulator, theme switching, exact-identifier search, and dependency injection.

All 21 unit tests passed. Linting, TypeScript checking, and the production build passed. The full Playwright suite passed all 24 tests, covering routes, search, bookmarks, theme, local progress export/import, quiz scoring, assignments, all mandatory simulations, and mobile navigation.

The chapter and home screens passed the page-overflow and runtime-error checks at 375, 768, 1024, 1440, and 1920 CSS pixels in both light and dark themes. Thirty screenshots from the latest browser run are retained under the ignored `tmp/playwright/screenshots/` directory for local visual review. Four additional consecutive runs of the reading-position resume check passed. A delayed scroll event from a chapter route could previously update progress while navigating home. The reader now ignores those events after its route changes, and browser scroll restoration is controlled by the application.
