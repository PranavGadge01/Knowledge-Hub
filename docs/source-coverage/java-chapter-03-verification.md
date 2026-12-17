# Java Chapter 3 verification

## Original verification reported in the PDF

Pages 173–174 report that the source author compiled and executed SchoolApp with OpenJDK 21 and `javac --release 17`. They also report passing checks for initialization order and the omission of static initialization on the second construction, static method hiding, runtime instance dispatch, field hiding, explicit default-method resolution, an abstract subclass deferring implementation, independent array copying, and project grading and defensive copying. The source describes the remaining standalone snippets as educational examples, some of which were uncompiled.

## Independent compilation and execution

Oracle JDK 24.0.2 compiled 37 source files across 35 isolated example groups with the Java 17 target, excluding SchoolApp and the supplementary dispatch fixture. The host runtime was Java SE 24.0.2+12-54 with the HotSpot 64-Bit Server VM. Each example had its own class output directory because some reuse class names such as `Student`, `Parent`, and `Child`. The Def1, Def3, and Def4 files compiled together so the package boundaries remained intact.

```sh
javac --release 17 -encoding UTF-8 -d <isolated-output> <source-files>
java -Duser.language=en -Duser.country=US -Dfile.encoding=UTF-8 -cp <isolated-output> <main-class>
```

All 35 runnable entry points exited with code 0 within the 12-second per-command limit. Their output matched the PDF, accounting for blank lines introduced by extraction. StudentIdentity compiled as a complete value class.

| Source file | PDF pages | Observed stdout in order |
| --- | --- | --- |
| StudentDemo.java | 9–10 | `101: Amit` · `102: Neha` · `Amit is studying` · `Neha is studying` |
| ConstructorDemo.java | 15 | `Student created` · `Student created` |
| ParameterizedDemo.java | 16–17 | `101 Amit` · `102 Neha` |
| ChainDemo.java | 24–25 | `Two-argument constructor` · `One-argument constructor` |
| ParentChildDemo.java | 26–27 | `Parent constructor` · `Child constructor` |
| InitializationDemo.java | 29–30 | `1. Parent static block` · `2. Child static block` · `3. Parent instance block: 10` · `4. Parent constructor` · `5. Child instance block: 20` · `6. Child constructor` · `--- Second object ---` · `3. Parent instance block: 10` · `4. Parent constructor` · `5. Child instance block: 20` · `6. Child constructor` |
| CopyDemo.java | 32–33 | `Ram` · `Rahul` · `false` |
| StaticDemo.java | 37 | `3` |
| StaticBlockDemo.java | 39 | `Static block executed` · `100` |
| NestedDemo.java | 39–40 | `a` · `b` · `10` |
| StaticInheritanceDemo.java | 41 | `100` · `Parent static method` · `200` |
| p1/Def1.java | 46 | Compiled declaration used by Def3 and Def4 |
| p2/Def3.java | 47–48 | `30` |
| p2/Def4.java | 47–48 | `20` · `30` |
| EncapsulationDemo.java | 50–51 | `true` · `1200` |
| StudentIdentity.java | 53–54 | Compiled declaration |
| InheritanceDemo.java | 55–56 | `10` · `20` · `Parent class method` · `Child class method` |
| SuperFieldDemo.java | 60 | `20` · `20` · `10` |
| SuperMethodDemo.java | 61 | `Parent implementation` · `Child implementation` |
| OverloadingDemo.java | 64 | `30` · `60` · `6.0` |
| InheritedOverloadDemo.java | 65–66 | `Integer: 100` · `String: Java` |
| OverridingDemo.java | 68–69 | `Animal sound` · `Dog barks` · `Cat meows` |
| HidingDemo.java | 72–73 | `Parent static method` · `Child static method` |
| FieldHidingDemo.java | 73–74 | `10` · `20` |
| CombinedDemo.java | 80–81 | `Child Object` · `Child String` |
| VehicleDemo.java | 86–88 | `Car starts with key` · `Bike starts with button` · `Vehicle refueled` · `Car stopped` |
| AbstractChildDemo.java | 90 | `Puppy barks` |
| AbstractConstructorDemo.java | 92–93 | `Vehicle constructor` · `Car constructor` · `Toyota` |
| ConstructorTrap.java | 94–95 | `0` |
| PaymentDemo.java | 98–100 | `UPI payment: Rs. 500` · `Card payment: Rs. 1000` |
| DefaultMethodDemo.java | 103–104 | `Car started` · `Vehicle stopped` |
| LoggerDemo.java | 105–106 | `[INFO] Application started` · `[ERROR] Invalid request` |
| AssociationDemo.java | 117–118 | `Teaching Amit` |
| AggregationDemo.java | 119–121 | `Department: Information Technology` · `Sharma` · `Patel` |
| CompositionDemo.java | 121–123 | `Pizza x 2` · `Burger x 1` |
| EqualityDemo.java | 130–131 | `false` · `true` · `true` |
| ResourceDemo.java | 135–136 | `Session opened` · `Executing operation` · `Session closed` |

## Supplementary compiler and runtime probes

| Probe | Result |
| --- | --- |
| Uncomment all three prohibited accesses in Def3 | Java 17 compilation rejected package-private `a`, protected `b`, and private `d`. |
| Access `b` through a Def1-typed expression from a subclass in the other package | Java 17 compilation rejected the access even though the runtime object was a subclass instance. |
| Use `new Student()` after declaring only `Student(int)` | Java 17 compilation reported that the required `int` argument was missing. |
| Rely on implicit `super()` when Parent declares only `Parent(int)` | Java 17 compilation reported that the required `int` argument was missing. |
| Create a cycle of two `this(...)` invocations | Java 17 compilation reported a recursive constructor invocation. |
| Print before explicit `super(100)` | The compiler rejected the invocation under the Java 17 target. Oracle javac 24 identified the statement order as requiring its flexible constructor preview feature. |
| Inherit two unrelated `default void show()` implementations | Java 17 compilation reported unrelated inherited defaults. |
| Declare a static method inside a reconstructed non-static `temp` inner class | `--release 17` accepted the declaration. `--release 15` reported an illegal static declaration in the inner class. |
| Deposit past `Long.MAX_VALUE`, deposit zero, and withdraw zero, a negative amount, or more than the balance | The harness caught the expected exceptions, observed `false` from the rejected withdrawals, and verified that balances were preserved. |
| Share a marks array, clone it, and clone a two-dimensional array | The shared update reached the original, the independently cloned array preserved the original, and the multidimensional clone shared its inner array. |

## Observed bytecode

`javap -v` reported class-file major version 61 for the compiled CombinedDemo. The following instructions came from `javap -c` on isolated build outputs.

| Class inspected | Instructions observed |
| --- | --- |
| CombinedDemo | `invokespecial Child.<init>`; `invokevirtual Parent.show:(Ljava/lang/Object;)V` and `invokevirtual Child.show:(Ljava/lang/String;)V` |
| HidingDemo | `invokestatic Parent.show:()V` and `invokestatic Child.show:()V` |
| FieldHidingDemo | `getfield Parent.number:I`, `checkcast Child`, and `getfield Child.number:I` |
| Checkout in PaymentDemo | `invokeinterface Payment.pay:(I)V` |
| Child in SuperMethodDemo | `invokespecial Parent.<init>` and `invokespecial Parent.show:()V` |

## SchoolApp, coding challenges and dispatch fixture

Run `node scripts/verify-java-oop-assessments.mjs` from the repository root. The script uses separate output directories and an English (United States) runtime locale so the decimal formatting check is reproducible. With Oracle JDK 24.0.2 and `javac --release 17`, SchoolApp printed the original results:

```text
101 Amit | 83.67% | A
102 Neha | 65.00% | F
Student
```

The SchoolApp fixture verified name, roll number and marks validation, both grading policies, grade boundaries, averages and defensive copying. In particular, a grading policy that mutates and retains the array supplied to it cannot change the Result's internal marks. Ten challenge fixtures compiled and produced their expected output. Two fixtures elicited the expected compiler diagnostics for a missing no-argument constructor and conflicting interface defaults. [Verification script](../../scripts/verify-java-oop-assessments.mjs) · [SchoolApp fixture](../../tests/fixtures/java-oop/SchoolAppChecks.java)

The supplementary `DispatchFixture.java` compiled with the same Java 17 target. For `Animal`, `Dog` and `Cat` receivers held in `Animal` references, the instance call printed `Animal sound`, `Dog barks` and `Cat meows` respectively. The static call printed `Animal static method` and the field read printed `Animal` in every case. [Dispatch fixture](../../src/content/java/core-java/chapter-03/examples/dispatch-fixture/DispatchFixture.java)

## Site and browser verification

Checks ran on Node.js 24.15.0. ESLint, TypeScript and the Vite production build passed. Vitest passed all 180 tests across seven files. Playwright passed all 34 tests on the final run, including the existing handbook and Chapter 1 and 2 regressions. An earlier concurrent run encountered a Chapter 2 loading timeout and a detached Chapter 1 screenshot target. Both passed when the full browser suite ran separately from the screenshot capture.

The Chapter 3 tests verified direct section URLs, full-text search, chapter navigation, revision mode, bookmark and reading-position restoration, interview and challenge answers, quiz scoring and retries, and persisted assignment progress. They also verified object aliasing, the second-object initialization trace, independent array copying, the SchoolApp download and grading switch, and that the Classroom aggregation link appears only after adding the selected Student.

The Express production smoke test loaded the direct Chapter 3 URL, all 24 sections and seven illustrations, verified the downloaded Java file byte-for-byte, and exercised keyboard focus and browser back and forward. The build includes the static-host HTML fallback rule in `dist/_redirects`.

## Responsive inspection

Reviewed production browser screenshots at 375, 768, 1024, 1440 and 1920 CSS pixels in both themes. Each combination loaded all 24 sections without page-wide horizontal overflow or console errors. The review covered the chapter layout, constructor initialization, object copying, dynamic dispatch, access levels, UML notation, SchoolApp architecture and the grading controls. The grading connectors are separated, and long code lines scroll inside their own blocks on mobile.

## Scope and limitations

The static PDF exposed initial simulation states, the assessment prompts and a few answers. Its hidden interaction states and collapsed answers were reconstructed where applicable. The browser models a bounded set of Java behaviors. The separate Java runs verify the listed complete programs and expected compiler failures against the Java 17 target. [Coverage report](java-chapter-03.md) · [Visual inventory](java-chapter-03-visuals.md) · [Technical corrections](java-chapter-03-corrections.md)
