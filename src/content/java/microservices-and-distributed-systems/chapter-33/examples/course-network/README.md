# Course Network

Extract the read path of the Volume 4 Course API. The original single application remains available in the handbook. Here the catalog owns course facts. Enrollment owns reservations, idempotency and the local outbox. They exchange JSON over HTTP. Neither service reads the other database.

## Verify

Use a JDK 17 or later and Maven 3.9. Run `mvn clean verify` in the directory containing this README. The final module starts both packaged JARs on random loopback ports, checks the catalog challenge and health, checks a missing course, replays a command, races two buyers for the last seat and stops Catalog to verify degraded behavior. It then stops both processes. Run the Maven reactor sequentially. The first build needs access to Maven Central.

## Run

The two tests in `BookingStoreTest` run against a separate, disposable H2 instance. One proves a failure on the final insert restores the seat. The other serves a slow catalog response on loopback and compares two read timeouts. `NetworkIT` checks the two JARs, including concurrent requests with a shared key and requests with distinct keys. You can find the application logs from that run in `verification/target`.

Use two terminal windows from this directory. Supply the same fresh disposable CATALOG_PASSWORD in each process environment. For PowerShell, create a local value with `$env:CATALOG_PASSWORD = [guid]::NewGuid().ToString()` and start a second shell from that session so it inherits the variable. Do not share it or use a real credential.

1. Run `java -jar catalog/target/catalog-1.0.0.jar` in the first shell.
2. Run `java -jar enrollment/target/enrollment-1.0.0.jar` in the second.
3. Use an additional terminal for the following PowerShell commands.

```powershell
$base = 'http://127.0.0.1:8102'
Invoke-RestMethod "$base/actuator/health"
$key = [guid]::NewGuid().ToString()
$headers = @{ 'Idempotency-Key' = $key }
Invoke-WebRequest "$base/enrollments/1" -Method Post -Headers $headers -UseBasicParsing
Invoke-WebRequest "$base/enrollments/1" -Method Post -Headers $headers -UseBasicParsing
Invoke-RestMethod "$base/enrollments/$key"
```

The first response is 201. The second is 200 with the same result. Reusing the key for course 2 gives 409. A different key on course 1 also gives 409 because its only seat is taken. Course 2 starts with two seats. Missing courses give 404. A direct catalog GET to port 8101 requires HTTP Basic for the service account named enrollment.

Stop only Catalog with Ctrl+C. The existing key still replays. A new key for course 2 yields 503. Restart Catalog independently and repeat that same request. It can now succeed. Stop both with Ctrl+C when finished. Each in-memory H2 database resets on its own process restart.

## Limits

Use fictional data on the same machine. The anonymous enrollment endpoint and HTTP Basic on loopback are for the exercise. Do not expose them to a network. This project implements the lookup and booking path. The administrative endpoints remain in the Chapter 26 project. A production service requires durable stores, authenticated users, scoped idempotency, TLS and resource-specific authorization. The outbox insert is atomic with the booking, but no broker relay runs here. The discovery, edge, cloud configuration, tracing exporters, identity provider and broker lessons are separate design experiments.
