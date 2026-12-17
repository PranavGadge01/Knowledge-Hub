# Java Chapter 5 source coverage

[Combined source PDF](<../../sources/ChatGPT-Structure Java Notes Plan-20261203-1940(1).pdf>) · SHA-256 `f223e1b079c5bacb80ccc80c50ffbaa9b8a967cb2fd99547683a84dc65dde7c5`

Physical pages **154–316** are accounted for here. Chapter 5 starts on physical page 154. The source was rendered and visually reviewed alongside positioned text, local graphics and annotations. The source references earlier Java.BasicAdv.pdf notes. Statements about those earlier notes follow the supplied export.

[Page manifest](java-chapter-05.json) · [Visual inventory](java-chapter-05-visuals.md) · [Corrections](java-chapter-05-corrections.md) · [Verification](java-chapter-05-verification.md)

## Educational coverage

The chapter includes **29 sections**, **15 source labs**, **44 interview prompts**, **20 output challenges**, **25 MCQs**, **31 assignments** and **7 consolidated corrections**. The generic-type clarification continuing onto page 232 is also retained.

| Section | Physical pages |
| --- | --- |
| [5.1 Introduction to strings](/library/java/core-java/strings-wrappers-and-generics#section-5-1) | 158–160 |
| [5.2 String creation and internal representation](/library/java/core-java/strings-wrappers-and-generics#section-5-2) | 160–164 |
| [5.3 String immutability](/library/java/core-java/strings-wrappers-and-generics#section-5-3) | 164–168 |
| [5.4 String pool and intern()](/library/java/core-java/strings-wrappers-and-generics#section-5-4) | 168–172 |
| [5.5 String equality and comparison](/library/java/core-java/strings-wrappers-and-generics#section-5-5) | 173–177 |
| [5.6 Important String methods](/library/java/core-java/strings-wrappers-and-generics#section-5-6) | 177–185 |
| [5.7 String concatenation and performance](/library/java/core-java/strings-wrappers-and-generics#section-5-7) | 185–188 |
| [5.8 StringBuilder](/library/java/core-java/strings-wrappers-and-generics#section-5-8) | 188–193 |
| [5.9 StringBuffer and thread safety](/library/java/core-java/strings-wrappers-and-generics#section-5-9) | 193–194 |
| [5.10 Unicode, UTF-16 and UTF-8](/library/java/core-java/strings-wrappers-and-generics#section-5-10) | 194–200 |
| [5.11 Regular expressions and text formatting](/library/java/core-java/strings-wrappers-and-generics#section-5-11) | 200–205 |
| [5.12 Primitives and wrapper classes](/library/java/core-java/strings-wrappers-and-generics#section-5-12) | 205–209 |
| [5.13 All eight wrapper classes](/library/java/core-java/strings-wrappers-and-generics#section-5-13) | 209–213 |
| [5.14 Parsing and numeric conversion](/library/java/core-java/strings-wrappers-and-generics#section-5-14) | 213–220 |
| [5.15 Autoboxing and unboxing](/library/java/core-java/strings-wrappers-and-generics#section-5-15) | 220–224 |
| [5.16 Integer caching and object identity](/library/java/core-java/strings-wrappers-and-generics#section-5-16) | 224–228 |
| [5.17 Null unboxing and common wrapper traps](/library/java/core-java/strings-wrappers-and-generics#section-5-17) | 228–232 |
| [5.18 Why generics exist](/library/java/core-java/strings-wrappers-and-generics#section-5-18) | 232–235 |
| [5.19 Generic classes and interfaces](/library/java/core-java/strings-wrappers-and-generics#section-5-19) | 235–240 |
| [5.20 Generic methods and type inference](/library/java/core-java/strings-wrappers-and-generics#section-5-20) | 240–244 |
| [5.21 Bounded type parameters](/library/java/core-java/strings-wrappers-and-generics#section-5-21) | 244–248 |
| [5.22 Generic inheritance and invariance](/library/java/core-java/strings-wrappers-and-generics#section-5-22) | 248–251 |
| [5.23 Wildcards in Java generics](/library/java/core-java/strings-wrappers-and-generics#section-5-23) | 252–258 |
| [5.24 PECS principle and wildcard capture](/library/java/core-java/strings-wrappers-and-generics#section-5-24) | 258–263 |
| [5.25 Type erasure and bridge methods](/library/java/core-java/strings-wrappers-and-generics#section-5-25) | 263–270 |
| [5.26 Generic restrictions and heap pollution](/library/java/core-java/strings-wrappers-and-generics#section-5-26) | 271–279 |
| [5.27 Generics in Spring Boot and Hibernate](/library/java/core-java/strings-wrappers-and-generics#section-5-27) | 280–283 |
| [5.28 Integrated Practical Project — Student Score Processing Pipeline](/library/java/core-java/strings-wrappers-and-generics#section-5-28) | 283–293 |
| [5.29 Chapter revision and assessment](/library/java/core-java/strings-wrappers-and-generics#section-5-29) | 293–316 |

## Physical page coverage

| Page | Educational material | Treatment |
| --- | --- | --- |
| 154 | Conversation prompt and export activity | Export metadata |
| 155 | Tested generic score repository integration | Source graphics: page-155-figure-1 |
| 156 | String message = "Marks: " + marks.get(0); | Educational explanation and examples |
| 157 | Expanded into numeric limits and overflow | Educational explanation and examples |
| 158 | 5.1 Introduction to strings | 5.1 · Educational explanation and examples |
| 159 | 5.1.1 Why do we need strings? | 5.1 · Educational explanation and examples |
| 160 | 5.1.2 Is String a primitive type? | 5.1 · 5.2 · Educational explanation and examples |
| 161 | String b = new String("Java"); | 5.2 · Complete Java programs: StringCreationDemo.java |
| 162 | 5.2.2 Internal structure of String | 5.2 · Complete Java programs: StringCreationDemo.java |
| 163 | The internal implementation changed significantly between Java 8 and Java 9. | 5.2 · Source graphics: page-163-figure-1 |
| 164 | 5.3 String immutability | 5.2 · 5.3 · Educational explanation and examples |
| 165 | 5.3.1 Internal memory working | 5.3 · Educational explanation and examples |
| 166 | The original object may remain reachable through other references or the intern pool. | 5.3 · Source graphics: page-166-figure-1, page-166-figure-2 · Interactive immutability |
| 167 | 5.3.2 Why is String immutable? | 5.3 · Interactive immutability |
| 168 | 5.4 String pool and intern() | 5.3 · 5.4 · Educational explanation and examples |
| 169 | 5.4.1 String literals vs new String() | 5.4 · Source graphics: page-169-figure-1 |
| 170 | 5.4.2 How many objects does new String("Java") create? | 5.4 · Educational explanation and examples |
| 171 | 5.4.4 The intern() method | 5.4 · Educational explanation and examples |
| 172 | final String constant = "Ja"; | 5.4 · Interactive string-identity |
| 173 | 5.5 String equality and comparison | 5.5 · Interactive string-identity |
| 174 | 5.5.3 Practical login example | 5.5 · Educational explanation and examples |
| 175 | 5.5.5 equalsIgnoreCase() | 5.5 · Educational explanation and examples |
| 176 | 5.5.7 String hashCode() | 5.5 · Educational explanation and examples |
| 177 | 5.6 Important String methods | 5.5 · 5.6 · Educational explanation and examples |
| 178 | 5.6.2 Extracting text | 5.6 · Source graphics: page-178-figure-1 · Interactive substring |
| 179 | 5.6.3 Searching within strings | 5.6 · Interactive substring |
| 180 | 5.6.4 Transforming strings | 5.6 · Educational explanation and examples |
| 181 | trim() removes leading and trailing characters whose code-unit value is at most | 5.6 · Educational explanation and examples |
| 182 | 5.6.5 Case conversion and Locale | 5.6 · Source graphics: page-182-figure-1 |
| 183 | 5.6.7 Joining strings | 5.6 · Educational explanation and examples |
| 184 | List.of("Amit", "Neha", "Rahul"); | 5.6 · Complete Java programs: StringMethodsDemo.java |
| 185 | 5.7 String concatenation and performance | 5.6 · 5.7 · Complete Java programs: StringMethodsDemo.java |
| 186 | 5.7.2 How does the compiler implement concatenation? | 5.7 · Complete Java programs: ConcatDemo.java |
| 187 | 5.7.3 The problem with repeated concatenation | 5.7 · Source graphics: page-187-figure-1 |
| 188 | 5.8 StringBuilder | 5.7 · 5.8 · Interactive concatenation |
| 189 | 5.8.1 Internal working | 5.8 · Educational explanation and examples |
| 190 | 5.8.2 Interactive StringBuilder laboratory | 5.8 · Source graphics: page-190-figure-1 · Interactive builder |
| 191 | 5.8.3 Important StringBuilder methods | 5.8 · Complete Java programs: BuilderDemo.java |
| 192 | 5.8.4 StringBuilder equality trap | 5.8 · Complete Java programs: BuilderDemo.java |
| 193 | 5.9 StringBuffer and thread safety | 5.8 · 5.9 · Educational explanation and examples |
| 194 | 5.10 Unicode, UTF-16 and UTF-8 | 5.9 · 5.10 · Educational explanation and examples |
| 195 | 5.10.2 Character vs code point vs code unit | 5.10 · Source graphics: page-195-figure-1 |
| 196 | System.out.println(text.length()); | 5.10 · Interactive unicode |
| 197 | 5.10.4 UTF-8 vs UTF-16 | 5.10 · Complete Java programs: UnicodeDemo.java · Interactive unicode |
| 198 | text.getBytes(StandardCharsets.UTF_8); | 5.10 · Complete Java programs: UnicodeDemo.java |
| 199 | 5.10.5 Iterating over Unicode text correctly | 5.10 · Educational explanation and examples |
| 200 | 5.11 Regular expressions and text formatting | 5.10 · 5.11 · Educational explanation and examples |
| 201 | Digit, with Unicode behavior depending on flags | 5.11 · Educational explanation and examples |
| 202 | 5.11.2 matches() vs find() | 5.11 · Complete Java programs: RegexDemo.java |
| 203 | 5.11.3 replace() vs replaceAll() | 5.11 · Interactive validation |
| 204 | 5.11.5 Text blocks | 5.11 · Educational explanation and examples |
| 205 | 5.12 Primitives and wrapper classes | 5.11 · 5.12 · Educational explanation and examples |
| 206 | 5.12.2 Is Java a purely object-oriented language? | 5.12 · Source graphics: page-206-figure-1 |
| 207 | 5.12.3 Why wrapper classes exist | 5.12 · Educational explanation and examples |
| 208 | 5.12.4 Primitive vs wrapper comparison | 5.12 · Educational explanation and examples |
| 209 | 5.13 All eight wrapper classes | 5.12 · 5.13 · Educational explanation and examples |
| 210 | 5.13.1 Wrapper hierarchy | 5.13 · Source graphics: page-210-figure-1 |
| 211 | 5.13.2 Complete program using all wrappers | 5.13 · Complete Java programs: WrapperDemo.java |
| 212 | 5.13.3 Wrapper classes are immutable | 5.13 · Complete Java programs: WrapperDemo.java |
| 213 | 5.14 Parsing and numeric conversion | 5.13 · 5.14 · Educational explanation and examples |
| 214 | 5.14.2 parseInt() vs valueOf() vs toString() | 5.14 · Source graphics: page-214-figure-1 |
| 215 | 5.14.3 Parsing different number systems | 5.14 · Complete Java programs: ConversionDemo.java |
| 216 | Converting in the other direction: | 5.14 · Interactive parse-int |
| 217 | 5.14.4 Numeric limits and overflow | 5.14 · Interactive parse-int |
| 218 | 5.14.5 Other numeric conversions | 5.14 · Educational explanation and examples |
| 219 | 5.14.7 Floating-point special values | 5.14 · Educational explanation and examples |
| 220 | 5.15 Autoboxing and unboxing | 5.14 · 5.15 · Educational explanation and examples |
| 221 | 5.15.2 Unboxing | 5.15 · Source graphics: page-221-figure-1 |
| 222 | 5.15.4 Boxing inside collections | 5.15 · Complete Java programs: BoxingCollectionDemo.java |
| 223 | 5.15.5 Boxing and arithmetic | 5.15 · Complete Java programs: BoxingCollectionDemo.java |
| 224 | 5.15.6 Widening and boxing rules | 5.15 · 5.16 · Educational explanation and examples |
| 225 | 5.16.1 Integer cache | 5.16 · Source graphics: page-225-figure-1 |
| 226 | 5.16.2 Interactive Integer cache visualizer | 5.16 · Interactive integer-cache |
| 227 | 5.16.4 Comparing wrappers and primitives | 5.16 · Educational explanation and examples |
| 228 | 5.17 Null unboxing and common wrapper traps | 5.16 · 5.17 · Educational explanation and examples |
| 229 | 5.17.2 Nullable Boolean trap | 5.17 · Source graphics: page-229-figure-1 |
| 230 | 5.17.3 Ternary operator trap | 5.17 · Interactive nullable |
| 231 | for (long i = 0; i < 1_000_000; i++) { | 5.17 · Educational explanation and examples |
| 232 | 5.18 Why generics exist | 5.17 · 5.18 · Educational explanation and examples |
| 233 | 5.18.2 Solution: Generic types | 5.18 · Educational explanation and examples |
| 234 | Box<String> box = new Box<>(); | 5.18 · Source graphics: page-234-figure-1 |
| 235 | 5.18.3 Generic terminology | 5.18 · 5.19 · Complete Java programs: GenericBoxDemo.java |
| 236 | public class GenericBoxDemo { | 5.19 · Complete Java programs: GenericBoxDemo.java |
| 237 | 5.19.2 Multiple type parameters | 5.19 · Interactive generic-box |
| 238 | Pair<Integer, String> student = | 5.19 · Educational explanation and examples |
| 239 | 5.19.3 Generic interfaces | 5.19 · Educational explanation and examples |
| 240 | 5.20 Generic methods and type inference | 5.19 · 5.20 · Educational explanation and examples |
| 241 | public class GenericMethodDemo { | 5.20 · Complete Java programs: GenericMethodDemo.java |
| 242 | 5.20.2 Type inference | 5.20 · Educational explanation and examples |
| 243 | 5.20.4 Generic class vs generic method | 5.20 · Educational explanation and examples |
| 244 | 5.20.5 Generic constructors | 5.20 · 5.21 · Educational explanation and examples |
| 245 | 5.21.2 Upper-bounded type parameters | 5.21 · Source graphics: page-245-figure-1 |
| 246 | Complete bounded generic class program | 5.21 · Complete Java programs: BoundedDemo.java |
| 247 | 5.21.3 Multiple bounds | 5.21 · Complete Java programs: MaximumDemo.java |
| 248 | 5.22 Generic inheritance and invariance | 5.21 · 5.22 · Educational explanation and examples |
| 249 | 5.22.2 Why does Java impose this restriction? | 5.22 · Source graphics: page-249-figure-1 |
| 250 | 5.22.3 Arrays behave differently | 5.22 · Source graphics: page-250-figure-1 |
| 251 | 5.22.4 What generic inheritance is allowed? | 5.22 · Educational explanation and examples |
| 252 | 5.23 Wildcards in Java generics | 5.23 · Educational explanation and examples |
| 253 | 5.23.2 Upper-bounded wildcard — <? extends T> | 5.23 · Educational explanation and examples |
| 254 | static double sum(List<? extends Number> numbers) { | 5.23 · Complete Java programs: SumDemo.java |
| 255 | 5.23.3 Lower-bounded wildcard — <? super T> | 5.23 · Complete Java programs: SumDemo.java |
| 256 | Use a lower-bounded wildcard. | 5.23 · Complete Java programs: LowerBoundDemo.java |
| 257 | 5.23.4 Interactive wildcard type checker | 5.23 · Complete Java programs: LowerBoundDemo.java · Interactive wildcards |
| 258 | 5.24 PECS principle and wildcard capture | 5.23 · 5.24 · Interactive wildcards |
| 259 | 5.24.1 Producer Extends | 5.24 · Source graphics: page-259-figure-1 |
| 260 | 5.24.3 Complete PECS copy method | 5.24 · Complete Java programs: PECSDemo.java |
| 261 | 5.24.4 Type parameter vs wildcard | 5.24 · Interactive pecs |
| 262 | 5.24.5 Wildcard capture | 5.24 · Complete Java programs: CaptureDemo.java |
| 263 | 5.25 Type erasure and bridge methods | 5.24 · 5.25 · Complete Java programs: CaptureDemo.java |
| 264 | For ordinary unbounded type parameters, the erased type is Object. | 5.25 · Interactive erasure |
| 265 | 5.25.2 Compiler-inserted casts | 5.25 · Interactive erasure |
| 266 | 5.25.3 Are Box of String and Box of Integer different classes? | 5.25 · Complete Java programs: ErasureDemo.java |
| 267 | 5.25.4 Does Java erase all generic information? | 5.25 · Complete Java programs: ReflectionDemo.java · Source graphics: page-267-figure-1 |
| 268 | 5.25.5 Bridge methods | 5.25 · Complete Java programs: ReflectionDemo.java |
| 269 | Before erasure, the overriding relationship is valid. | 5.25 · Educational explanation and examples |
| 270 | set(Object) — generated by compiler | 5.25 · Source graphics: page-270-figure-1 |
| 271 | 5.26 Generic restrictions and heap pollution | 5.26 · Educational explanation and examples |
| 272 | The erased runtime representation also does not provide sufficient information to | 5.26 · Complete Java programs: FactoryDemo.java |
| 273 | 5.26.3 Cannot use a class type parameter directly in static | 5.26 · Educational explanation and examples |
| 274 | 5.26.5 instanceof and generic types | 5.26 · Educational explanation and examples |
| 275 | 5.26.6 Erasure can cause method signature clashes | 5.26 · Educational explanation and examples |
| 276 | 5.26.7 Generic exceptions | 5.26 · Educational explanation and examples |
| 277 | 5.26.9 Heap pollution | 5.26 · Complete Java programs: PollutionDemo.java |
| 278 | 5.26.10 Generic varargs and @SafeVarargs | 5.26 · Source graphics: page-278-figure-1 |
| 279 | This is a programmer assertion about the method's behavior, not a mechanism that | 5.26 · Educational explanation and examples |
| 280 | 5.27 Generics in Spring Boot and Hibernate | 5.27 · Source graphics: page-280-figure-1 |
| 281 | The same response structure can be reused: | 5.27 · Educational explanation and examples |
| 282 | 5.27.3 Wrapper classes in database entities | 5.27 · Educational explanation and examples |
| 283 | 5.28 Integrated practical project — Student Score | 5.27 · 5.28 · Educational explanation and examples |
| 284 | 5.28.1 Complete runnable implementation | 5.28 · Complete Java programs: ScoreApp.java · Source graphics: page-284-figure-1 |
| 285 | record StudentScore(String name, Integer marks) { | 5.28 · Complete Java programs: ScoreApp.java |
| 286 | // 3. Convert text into a typed object | 5.28 · Complete Java programs: ScoreApp.java |
| 287 | throw new IllegalArgumentException( | 5.28 · Complete Java programs: ScoreApp.java |
| 288 | // 7. Application entry point | 5.28 · Complete Java programs: ScoreApp.java |
| 289 | 5.28.2 Detailed code walkthrough | 5.28 · Educational explanation and examples |
| 290 | The negative split limit ensures an empty final field is not silently discarded. | 5.28 · Educational explanation and examples |
| 291 | 5.28.3 Interactive student score processor | 5.28 · Interactive score-app |
| 292 | 5.28.4 Concepts applied | 5.28 · Interactive score-app |
| 293 | 5.29 Chapter revision and assessment | 5.28 · 5.29 · Educational explanation and examples |
| 294 | Creation · Immutability · String pool | 5.29 · Source graphics: page-294-figure-1 |
| 295 | Returns canonical String reference | 5.29 · Educational explanation and examples |
| 296 | Subtype relationships do not automatically transfer to parameterized types | 5.29 · Assessment: interview |
| 297 | 10. What is the difference between StringBuilder and StringBuffer? | 5.29 · Assessment: interview |
| 298 | 29. Can a generic type argument be int? | 5.29 · Assessment: interview |
| 299 | Section continuation | 5.29 · Assessment: challenges |
| 300 | String b = new String("Java"); | 5.29 · Assessment: challenges |
| 301 | StringBuilder a = new StringBuilder("Java"); | 5.29 · Assessment: challenges |
| 302 | Wrapper and primitive comparison | 5.29 · Assessment: challenges |
| 303 | List<Integer> ints = new ArrayList<>(); | 5.29 · Assessment: challenges |
| 304 | List<String> a = new ArrayList<>(); | 5.29 · Assessment: challenges, quiz |
| 305 | It is an immutable reference type | 5.29 · Assessment: quiz |
| 306 | 7. What does Java String.length() count? | 5.29 · Assessment: quiz |
| 307 | 12. What is automatic primitive-to-wrapper conversion called? | 5.29 · Assessment: quiz |
| 308 | 17. Can List<Integer> be directly assigned to List<Number>? | 5.29 · Assessment: quiz |
| 309 | 22. Why are bridge methods generated? | 5.29 · Assessment: quiz |
| 310 | Complete these exercises to strengthen your coding skills rather than relying only on | 5.29 · Assessment: assignments |
| 311 | Read a String and report invalid input or overflow without crashing. | 5.29 · Assessment: assignments |
| 312 | Compile a generic superclass and specialized subclass, then inspect the generated bridge | 5.29 · Assessment: assignments |
| 313 | Preserved with bytecode inspection | 5.29 · Educational explanation and examples |
| 314 | StringBuilder capacity growth from 16 to 34 | 5.29 · Educational explanation and examples |
| 315 | Modern concatenation bytecode | 5.29 · Educational explanation and examples |
| 316 | Chapter 6 will explain how to build Java applications that handle unexpected | 5.29 · Educational explanation and examples |

## Implementation files

- Registered the chapter and its stable section IDs in [chapter-05.ts](../../src/content/java/chapter-05.ts) and the [registry](../../src/content/registry-data.ts).
- Added [MDX, revision, practice, assessments and isolated Java examples](../../src/content/java/core-java/chapter-05/).
- Reused the shared layout, search, assessment state, bookmarks, code blocks, download control, lab shell and object graph. Added shared input, stepping, capacity and slot controls and a source figure component. [Chapter labs](../../src/components/interactive/java-core/) · [Browser tests](../../tests/java-core-next.spec.ts) · [Model tests](../../tests/java-core-next.test.ts)
