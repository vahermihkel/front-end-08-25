package ee.mihkel.backend.controller;

import ee.mihkel.backend.entity.Product;
import ee.mihkel.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController     // Spring - annotation (@ algusega)     React - hook (use algusega)
// By default pääseb ligi brauser + postman, aga mitte ükski teine server (localhost)
// turvalisuse tõttu on ülejäänud blokeeritud
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {
    // http://localhost:8080

    @Autowired
    ProductRepository productRepository;

    // http://localhost:8080/products    ---->  []
    @GetMapping("products")
    public List<Product> getProducts() {
        return productRepository.findAll();
    }

    @DeleteMapping("products/{id}")
    public List<Product> deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id); // kustutan andmebaasist
        return productRepository.findAll(); // võtan kõik tooted andmebaasist
    }

    @PostMapping("products")
    public List<Product> addProduct(@RequestBody Product product) {
        productRepository.save(product); // lisan andmebaasi
        return productRepository.findAll(); // võtan kõik tooted andmebaasist
    }

    @GetMapping("products/{id}")
    public Product getProduct(@PathVariable Long id) {
        return productRepository.findById(id).orElse(null);
    }

    @PutMapping("products")
    public List<Product> editProduct(@RequestBody Product product) {
        productRepository.save(product); // lisan andmebaasi
        return productRepository.findAll(); // võtan kõik tooted andmebaasist
    }

    // http://localhost:8080/suvalinetekst    ---->  "Hello products"
    @GetMapping("suvalinetekst")
    public String getSuvalinetekst() {
        return "Hello products";
    }

    @GetMapping("kaks")
    public String[] getProducts2() {
        return new String[]{"a", "b", "c"};
    }

    @GetMapping("kolm")
    public List<String> getProducts3() {
        return new ArrayList<>(List.of("d", "e", "f"));
    }
}
