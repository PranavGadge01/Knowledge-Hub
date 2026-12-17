# Chapter 8 early sections — visual transformation record

Reviewed the existing MDX against the Chapter 8 source text and page-level extraction in sources/ChatGPT-Structure Java Notes Plan-20261203-2107.pdf and tmp/pdfs/java-chapters-06-09/page-309.txt through page-322.txt.

## Section 8.1 — Introduction to functional programming

- **Content retained:** imperative and stream-based mark filtering at 40, input values 25, 80, 35, 90, 60, both outputs [80, 90, 60]; the functional-concepts definitions; pure square and stateful accumulator examples; repeated-call behavior; the point that applications need side effects and should control where they occur.
- **Presentation:** restored both examples as complete contiguous Java programs; added a two-path visual and a semantic concept table; clarified each stream operation beside the example.
- **Redundancy removed:** replaced the extracted label-by-label flow transcript with two concise paths that preserve its imperative and declarative steps.

## Section 8.2 — Lambda expressions

- **Content retained:** Java 8 motivation; anonymous-class and lambda forms of Runnable; all listed syntax forms; a complete Calculator program and outputs 15, 5, 50 for operands 10 and 5; target typing; the var limitation and Java 10 version; invokedynamic and LambdaMetafactory as a typical implementation; javac/javap inspection commands; non-capturing lambda identity caveat; effectively-final capture, mutation through a captured object reference, and the lambda/anonymous-class comparison.
- **Presentation:** added a target-typing flow and comparison tables; reassembled fragmented code into complete runnable examples; kept the working JavaNextLab calculator lab as the sole interactive calculator experiment.
- **Redundancy removed:** removed the static duplicate calculator transcript whose controls were inert; retained the functional lab and its explanation.

## Section 8.3 — Functional interfaces

- **Content retained:** the one-logical-abstract-method/SAM contract; FunctionalInterface checking and its optional use; valid default and static methods; applicable public Object signatures; compatible inherited abstract methods; all listed built-in interfaces, inputs, outputs and abstract method names; Runnable and Callable package and pre-Java-8 distinctions.
- **Presentation:** showed lambda-to-interface invocation as a labeled flow, organized method-counting rules and built-in contracts into semantic tables, and restored the greeting code as a complete runnable example.

## Related lab correction

LambdaCalculator now uses the Java operators +, -, *, and / with integer semantics matching IntBinaryOperator. Division truncates toward zero; division by zero is shown as ArithmeticException rather than floating-point Infinity. The displayed Java snippet, operands and result explanation stay synchronized. The browser model is labeled as a predefined simulation and limits operands to -100 through 100, which keeps every result within the Java int range.

## Verification

- npm run typecheck — passed.
- npm run build — passed; Vite transformed 2,588 modules. It emitted the repository's existing large SearchBox chunk advisory.
- npx eslint src/components/interactive/java-core-next/chapter-08.tsx tests/java-lambda-calculator.spec.ts — passed.
- npx playwright test tests/java-lambda-calculator.spec.ts — passed. The check covers the 10/5 add/subtract/multiply outputs, integer division with positive and negative operands, displayed code, division by zero, and a 375-pixel viewport.
- Extracted runnable ImperativeDemo, FunctionalDemo, LambdaDemo, and GreetingDemo from the MDX and compiled each with javac --release 8; each ran with the documented output. The installed JDK reports that Java 8 source/target options are obsolete, but compilation succeeded.
- **Rendered-page inspection:** inspected §8.1's two-path comparison, the calculator and the functional-interface section at a 1440-pixel desktop viewport; inspected the §8.1 comparison and calculator at 375 pixels in dark mode. The chapter rendered all 28 sections, produced no page errors, and had no document-level horizontal overflow at the mobile width. Playwright element screenshots waited indefinitely for section stability, so viewport screenshots were used for the visual review. Screenshots are stored under tmp/verification/ch08-early.

## Source boundary note

The source-coverage table now assigns pages 320–322 to §8.3 because the built-in-interface table continues on page 322 before §8.4 begins on that same page. Both section entries are recorded on page 322.
