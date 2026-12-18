# Garage

Use JDK 17 and the supplied Maven Wrapper 3.3.4 (Maven 3.9.16). The first build needs a network connection for Maven, plugins and libraries. Run in this folder, beside pom.xml. Installed Maven 3.9.16 also works in place of the wrapper.

## PowerShell

```powershell
java -version
.\mvnw.cmd -v
.\mvnw.cmd clean package
.\mvnw.cmd dependency:tree
jar tf target/garage-1.0.0.jar
java -cp target/classes com.knowledgehub.garage.Garage
java -cp target/classes com.knowledgehub.garage.Garage electric
.\mvnw.cmd dependency:copy-dependencies "-DincludeScope=runtime"
java -cp "target/classes;target/dependency/*" com.knowledgehub.garage.LibraryProbe
java -cp "target/garage-1.0.0.jar;target/dependency/*" com.knowledgehub.garage.Garage electric
```

## macOS or Linux

```bash
chmod +x mvnw
java -version
./mvnw -v
./mvnw clean package
./mvnw dependency:tree
jar tf target/garage-1.0.0.jar
java -cp target/classes com.knowledgehub.garage.Garage
java -cp target/classes com.knowledgehub.garage.Garage electric
./mvnw dependency:copy-dependencies "-DincludeScope=runtime"
java -cp "target/classes:target/dependency/*" com.knowledgehub.garage.LibraryProbe
java -cp "target/garage-1.0.0.jar:target/dependency/*" com.knowledgehub.garage.Garage electric
```

Expect two passing CarTest tests, then Petrol engine started, Electric engine started, Available type: ApplicationContext and Electric engine started. Any argument list except zero arguments or the single word electric throws IllegalArgumentException.

Garage assembles the objects. LibraryProbe reads the name of a Spring interface. Neither starts a container. Try `java -cp target/classes com.knowledgehub.garage.LibraryProbe` to deliberately reproduce the missing runtime class. Repeat the full classpath command to repair it. After clean, rebuild and repeat the copy goal.

The scripts mvnw and mvnw.cmd are Apache Maven Wrapper scripts under the Apache License 2.0. See https://maven.apache.org/tools/wrapper/ and https://www.apache.org/licenses/LICENSE-2.0.
