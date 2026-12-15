package com.giftrecommendation.giftservice.service;

import com.giftrecommendation.giftservice.entity.Category;
import com.giftrecommendation.giftservice.exception.CategoryNotFoundException;
import org.springframework.stereotype.Service;
import com.giftrecommendation.giftservice.repository.CategoryRepository;

import java.util.List;

@Service

public class CategoryService {
    private final CategoryRepository categoryRepository;
    public CategoryService(CategoryRepository categoryRepository) {

        this.categoryRepository = categoryRepository;
    }
    public Category createCategory(Category category) {

        return categoryRepository.save(category);
    }
    public List<Category> getAllCategories() {

        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() ->
                        new CategoryNotFoundException(
                                "Category not found with id: " + id
                        )
                );
    }



    public Category updateCategory(Long id, Category category) {
        Category existingCategory = getCategoryById(id);

        existingCategory.setName(category.getName());
        existingCategory.setStatus(category.getStatus());

        return categoryRepository.save(existingCategory);
    }
}
