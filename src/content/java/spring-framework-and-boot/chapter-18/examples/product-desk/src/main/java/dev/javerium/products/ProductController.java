package dev.javerium.products;

import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import dev.javerium.products.ProductService.Product;

@RestController
public class ProductController {
    private final ProductService products;
    private final String label;

    public ProductController(ProductService products, @Value("${shop.label}") String label) {
        this.products = products;
        this.label = label;
    }
    @GetMapping("/home") public String home() { return label; }
    @PostMapping("/product") @ResponseStatus(HttpStatus.CREATED)
    public Product create(@RequestParam String name) { return products.createProduct(name); }
    @GetMapping("/product") public List<Product> list() { return products.list(); }
    @DeleteMapping("/product/{id}") public ResponseEntity<Void> delete(@PathVariable long id) {
        return ResponseEntity.status(products.remove(id) ? 204 : 404).build();
    }
    @ExceptionHandler(IllegalArgumentException.class) @ResponseStatus(HttpStatus.BAD_REQUEST)
    public String invalid() { return "Name required"; }
}
