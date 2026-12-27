# Product Desk

Use JDK 17 or 21 and Maven 3.9. Run `mvn clean verify` to exercise manual, XML, scanned and factory wiring, ColdDrink selection, scopes, profiles, MVC and the advice on both exits. The first build downloads dependencies.

Run `java -jar target/product-desk-1.0.0.jar --spring.profiles.active=lab` and open http://127.0.0.1:8081/home for Practice. Without the lab profile the label is Desk.

```sh
curl -X POST "http://127.0.0.1:8081/product?name=Pen"
curl "http://127.0.0.1:8081/product"
curl -X POST "http://127.0.0.1:8081/product?name="
curl -X DELETE "http://127.0.0.1:8081/product/1"
```

Compare the logs for a saved and a rejected product. Stop with Ctrl+C. This loopback teaching service has no authentication and loses state on restart. Use a new local process for each exercise.
