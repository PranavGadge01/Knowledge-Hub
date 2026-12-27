package dev.javerium.products;

import java.util.List;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class ProductService {
    public record Product(long id, String name) {}
    private final AtomicLong sequence = new AtomicLong();
    private final ConcurrentSkipListMap<Long, Product> products = new ConcurrentSkipListMap<>();

    public Product createProduct(String name) {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("Name required");
        var product = new Product(sequence.incrementAndGet(), name.strip());
        products.put(product.id(), product);
        return product;
    }
    public List<Product> list() { return List.copyOf(products.values()); }
    public boolean remove(long id) { return products.remove(id) != null; }
}
