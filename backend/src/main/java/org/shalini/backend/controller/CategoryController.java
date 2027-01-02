package org.shalini.backend.controller;

import lombok.AllArgsConstructor;
import org.shalini.backend.dto.CategoryRequest;
import org.shalini.backend.entity.Category;
import org.shalini.backend.service.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("v1/category")
public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping
    public Category save(@RequestBody CategoryRequest categoryRequest){
        return categoryService.save(categoryRequest);
    }

    @GetMapping
    public List<Category> getAll(){
        return categoryService.getAll();
    }
}
