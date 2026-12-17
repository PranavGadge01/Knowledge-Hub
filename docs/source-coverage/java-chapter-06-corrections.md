# Chapter 6 corrections and reconstruction

The source narrative and examples are preserved where visible. These corrections distinguish Java rules from simplified models and platform behavior.

| Topic | Corrected or clarified statement |
| --- | --- |
| Checked exceptions | A checked exception is a `Throwable` other than `RuntimeException` or `Error`; the compiler enforces catch-or-declare when applicable. It describes a compile-time obligation, not when the failure occurs. |
| `finally` | It executes for ordinary completion and most abrupt completions, but cannot be relied on after process/JVM termination. Returning or throwing from `finally` can replace a pending result/exception. |
| Try-with-resources | Resources close in reverse initialization order. A body exception remains primary and close failures are suppressed onto it. |
| `File`, `Path`, `Files` | Creating a `File` or `Path` value does not create a disk entry. `Files` operations perform I/O and may fail. Lexical normalization does not resolve symbolic links or consult the filesystem. |
| Stream `read()` and `available()` | Byte `read()` returns an unsigned byte value in `0..255` or `-1` at EOF. `available()` estimates bytes readable without blocking; it is not a general file length or EOF test. |
| Character encoding | Byte/character conversion should name an encoding such as UTF-8; implicit platform defaults are not a portable file format. |
| Buffering | `flush()` sends buffered data to the next layer. It does not promise durable media storage. `close()` also releases the resource. |
| Serialization | Default serialization records eligible non-transient, non-static instance fields. Transient fields restore to defaults; static fields belong to class state. Ordinary serializable objects are allocated without running their serializable class constructors/initializers; non-serializable superclass initialization is a separate rule. Never deserialize untrusted data without an explicit filter/policy. |
| Large files | Garbage collection is not timely resource management. Stream incrementally with bounded buffers and close resources deterministically. |
| StudentFileApp publication | Atomic move is a filesystem/provider capability, not universal. The program has a documented replace-existing fallback when atomic move is unsupported. |

The [Java 17 `InputStream` API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/InputStream.html) defines `available()` as an estimate. The [Java 17 serialization API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/ObjectInputStream.html) distinguishes non-transient/non-static fields and default restoration. Try-with-resources behavior is covered by the [Java Language Specification, try statements](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.20.3).

The unsupported textarea on source page 71 is replaced by a virtual-only multiline editor. Page 120's dropped StudentFileApp textarea is replaced by its separate accessible data editor. Both reconstructions are labeled and do not access the host filesystem.

Collapsed answer/output reveals are absent from the PDF export. Their expected results are reconstructed from the visible Java snippets and Java 17 rules; they are not attributed to hidden original author answers.
