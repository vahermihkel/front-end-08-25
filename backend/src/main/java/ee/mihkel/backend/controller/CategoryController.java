package ee.mihkel.backend.controller;

import ee.mihkel.backend.entity.Product;
import ee.mihkel.backend.entity.ProductCategory;
import ee.mihkel.backend.repository.CategoryRepository;
import ee.mihkel.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryController {

    @Autowired
    CategoryRepository categoryRepository;

    @GetMapping("categories")
    public List<ProductCategory> getCategories() {
        return categoryRepository.findAll();
    }

    @DeleteMapping("categories/{id}")
    public List<ProductCategory> deleteCategory(@PathVariable Long id) {
        categoryRepository.deleteById(id);
        return categoryRepository.findAll();
    }

    @PostMapping("categories")
    public List<ProductCategory> addCategory(@RequestBody ProductCategory category) {
        categoryRepository.save(category);
        return categoryRepository.findAll();
    }
}
