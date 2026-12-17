# StudentFileApp

This Java 17 console project reads UTF-8 student rows, validates each record, reports malformed rows, and safely publishes a summary file. `students.txt` includes three valid rows and two invalid rows so both paths are visible.

From this directory, compile and run with a JDK 17 or later:

```sh
javac --release 17 StudentFileApp.java
java StudentFileApp students.txt report.txt
```

The application writes the report contents to standard output and `report.txt`. Invalid row messages go to standard error. The locally observed output was:

```text
Line 4: marks must be an integer
Line 5: marks must be an integer
STUDENT REPORT
Amit: 85
Neha: 90
Rahul: 76
Accepted: 3
Rejected: 2
Average: 83.67
Published report: report.txt
```

The run was observed on JDK 24.0.2 with `--release 17`. This is local verification output, not an output quoted from the source PDF.
