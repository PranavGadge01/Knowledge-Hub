# ConcurrentPrintManager

This Java 17 project bounds worker and printer capacity, rejects duplicate job IDs, tracks concurrent job states, and waits for submitted work to finish.

From this directory, compile and run with a JDK 17 or later:

```sh
javac --release 17 ConcurrentPrintManager.java
java ConcurrentPrintManager
```

Observed output on JDK 24.0.2 with `--release 17`:

```text
accepted P-1: true
accepted P-2: true
accepted P-3: true
accepted P-4: true
duplicate P-1: false
P-1=COMPLETE
P-2=COMPLETE
P-3=COMPLETE
P-4=COMPLETE
completed jobs=4
completed pages=10
printer permits available=3
```

The printed state summary is stable for this workload. Worker scheduling itself is concurrent. This is local verification output, not code or output recovered from the source PDF.
