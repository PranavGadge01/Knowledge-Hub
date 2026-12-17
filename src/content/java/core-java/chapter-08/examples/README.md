# OrderAnalytics

This Java 17 console project uses records, streams and collectors to summarize paid orders, exact paise-based revenue, revenue by customer, the largest paid order, and a status partition.

From this directory, compile and run with a JDK 17 or later:

```sh
javac --release 17 OrderAnalytics.java
java OrderAnalytics
```

Observed output on JDK 24.0.2 with `--release 17`:

```text
Paid orders: 3
Other orders: 2
Revenue: INR 400.00
Amit: INR 200.00
Neha: INR 200.00
Largest: Neha / INR 200.00
```

This is local verification output. The source PDF's examples and expected results remain distinguished in the page manifest and lesson text.
