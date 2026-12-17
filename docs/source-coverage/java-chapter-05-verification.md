# Java Chapter 5 verification

## Source-reported checks

The supplied export reports selected checks using OpenJDK 21 with a Java 17 compilation target. It does not say that every standalone snippet was compiled. The local checks below used Oracle javac 24.0.2 with the Java 17 target and the Java 24 runtime.

## Independently compiled source programs

Compile each example directory separately to avoid name collisions. The package example compiles both source files together.

Compiled 22 files in 22 isolated groups. The 21 launches include the intentional ClassCastException from the heap-pollution example.

```sh
javac --release 17 -encoding UTF-8 -d <isolated-output> <source-files>
java -Duser.language=en -Duser.country=US -Dfile.encoding=UTF-8 -cp <isolated-output> <main-class>
```

| PDF pages | Source | Observed result |
| --- | --- | --- |
| 161–162 | [StringCreationDemo.java](../../src/content/java/core-java/chapter-05/examples/string-creation-demo/StringCreationDemo.java) | Java · Java · Java · Java · 123 |
| 184–185 | [StringMethodsDemo.java](../../src/content/java/core-java/chapter-05/examples/string-methods-demo/StringMethodsDemo.java) | Java Programming · 16 · Java · JAVA PROGRAMMING · 5 · [Java, Programming] · Core Java Programming |
| 191–192 | [BuilderDemo.java](../../src/content/java/core-java/chapter-05/examples/builder-demo/BuilderDemo.java) | Core Java Programming · Core Java Programming · 0 |
| 197–198 | [UnicodeDemo.java](../../src/content/java/core-java/chapter-05/examples/unicode-demo/UnicodeDemo.java) | 3 · 2 · U+1F600 · 5 · [65, -16, -97, -104, -128] · A? |
| 202–202 | [RegexDemo.java](../../src/content/java/core-java/chapter-05/examples/regex-demo/RegexDemo.java) | 101 |
| 211–212 | [WrapperDemo.java](../../src/content/java/core-java/chapter-05/examples/wrapper-demo/WrapperDemo.java) | 10 · 1000 · 100000 · 10000000000 · 3.14 · 99.99 · A · true |
| 215–215 | [ConversionDemo.java](../../src/content/java/core-java/chapter-05/examples/conversion-demo/ConversionDemo.java) | 124 · 124 · 1231 |
| 222–223 | [BoxingCollectionDemo.java](../../src/content/java/core-java/chapter-05/examples/boxing-collection-demo/BoxingCollectionDemo.java) | 175 |
| 235–236 | [GenericBoxDemo.java](../../src/content/java/core-java/chapter-05/examples/generic-box-demo/GenericBoxDemo.java) | Java · 85 · 99.5 |
| 241–241 | [GenericMethodDemo.java](../../src/content/java/core-java/chapter-05/examples/generic-method-demo/GenericMethodDemo.java) | Java · 100 · Amit · Neha · 10 · 20 |
| 246–246 | [BoundedDemo.java](../../src/content/java/core-java/chapter-05/examples/bounded-demo/BoundedDemo.java) | 25.0 · 6.25 |
| 247–247 | [MaximumDemo.java](../../src/content/java/core-java/chapter-05/examples/maximum-demo/MaximumDemo.java) | 20 · 5.5 · Banana |
| 254–255 | [SumDemo.java](../../src/content/java/core-java/chapter-05/examples/sum-demo/SumDemo.java) | 60.0 · 6.0 |
| 256–257 | [LowerBoundDemo.java](../../src/content/java/core-java/chapter-05/examples/lower-bound-demo/LowerBoundDemo.java) | [85, 90] · [85, 90] |
| 260–260 | [PECSDemo.java](../../src/content/java/core-java/chapter-05/examples/pecsdemo/PECSDemo.java) | [10, 20, 30] |
| 262–263 | [CaptureDemo.java](../../src/content/java/core-java/chapter-05/examples/capture-demo/CaptureDemo.java) | [Neha, Amit] |
| 266–266 | [ErasureDemo.java](../../src/content/java/core-java/chapter-05/examples/erasure-demo/ErasureDemo.java) | true |
| 267–268 | [ReflectionDemo.java](../../src/content/java/core-java/chapter-05/examples/reflection-demo/ReflectionDemo.java) | interface java.util.List · java.util.List<java.lang.String> |
| 272–272 | [FactoryDemo.java](../../src/content/java/core-java/chapter-05/examples/factory-demo/FactoryDemo.java) | Java |
| 277–277 | [PollutionDemo.java](../../src/content/java/core-java/chapter-05/examples/pollution-demo/PollutionDemo.java) | Exception in thread "main" java.lang.ClassCastException: class java.lang.Integer cannot be cast to class java.lang.String (java.lang.Integer and java.lang.String are in module java.base of loader 'bootstrap') |
| 284–288 | [ScoreApp.java](../../src/content/java/core-java/chapter-05/examples/score-app/ScoreApp.java) | Rejected: Invalid,xyz · Rejected: Missing, · STUDENT REPORT · Amit: 85 · Neha: 90 · Rahul: 76 · Average: 83.67 |

## Bytecode and project checks

[ConcatDemo.java](../../src/content/java/core-java/chapter-05/examples/concat-demo/ConcatDemo.java) on page 186 compiled as a complete class with no main method. Inspection of the original class with `javap -c -v ConcatDemo` showed the `makeConcatWithConstants` bootstrap.

- LanguageChecks independently checked constant and runtime String identity; intern(); UTF-16, code-point and UTF-8 counts; Integer cache boundaries; builder growth; trailing split empties; runtime ArrayList identity; and PECS copying. [LanguageChecks.java](../../tests/fixtures/java-memory-and-types/LanguageChecks.java)
- `javap -c -v` showed class-file major version 61, calls to `Integer.valueOf` and `Integer.intValue`, and `invokedynamic` for String concatenation. The derived setter's synthetic bridge carried `ACC_BRIDGE` and `ACC_SYNTHETIC` and cast Object to Integer before delegating.
- ScoreApp reproduced both rejected lines and the report with Amit 85, Neha 90, Rahul 76 and average 83.67. Its fixture checked validation, the immutable repository snapshot, average and empty-report failure. [ScoreAppChecks.java](../../tests/fixtures/java-memory-and-types/ScoreAppChecks.java)
- Executed or compiled all 20 challenge snippets in independent fixtures. Predicted exceptions or compiler failures were checked as applicable.

## Site and responsive verification

On Node.js 24.15.0, lint, TypeScript checking, all 205 unit tests, all 40 end-to-end tests and the Vite production build passed. The browser suite includes Chapters 1–3. The Chapter 5 checks covered section URLs, search, the ScoreApp download, independent bookmark and assignment state, Unicode counts, integer overflow and PECS compatibility. A production quiz check scored 25/25, retried and recovered the saved score after reload.

Reviewed the chapter header, Unicode inspector, PECS and ScoreApp in light and dark themes at 375, 768, 1024, 1440 and 1920 CSS pixels. All 29 sections and 15 labs loaded at each size without page-wide horizontal overflow or console errors. The production smoke check served the direct chapter URL from Express and confirmed the ScoreApp download matched its repository source byte for byte. Long code lines and extensive tables use internal scrolling.

The browser exercises support the documented subset of Java behavior. ScoreApp accepts simple comma-separated rows and signed ASCII integers. The browser’s empty-result message and per-row pipeline inspector are supplemental. Vite completed the build with a size advisory for the lazy search bundle.
