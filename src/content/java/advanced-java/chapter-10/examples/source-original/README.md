# Original JDBC program

Main.java transcribes the substantive code in physical pages 2–3 of 2(2).pdf. Original numbered comment headings are omitted; statements, identifiers, fixed credentials and behavior are preserved. The page-break line wraps have been joined, and p3 supplies the closing braces. The red handwritten annotation says “The driver is loaded into the system”.

The root/root strings are source-example values, not recommended configuration or actual supplied credentials. Read the corrected Student project before running anything. The source assumes a JDBC database and an employees table that it never defines. This is a reconstruction prerequisite, not recovered source content:

    CREATE DATABASE JDBC;
    USE JDBC;
    CREATE TABLE employees (id INT PRIMARY KEY, name VARCHAR(100));

The fixed insert can fail on a second run if id 2 already exists. The source prints only IDs; output order is unspecified without ORDER BY. Manual close calls can be skipped when an earlier operation throws. Missing driver loading is printed but the source still attempts to connect. The corrected project uses try-with-resources, explicit columns, environment configuration and parameter binding.

Compilation check: javac --release 17 Main.java. Running additionally needs MySQL, the assumed schema, appropriate local credentials and the Connector/J JAR on the runtime class path. This historical program has not been executed against a live MySQL instance in this verification.
