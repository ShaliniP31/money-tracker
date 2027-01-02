package org.shalini.backend.service;

import lombok.AllArgsConstructor;
import org.shalini.backend.dto.CategoryRequest;
import org.shalini.backend.entity.Category;
import org.shalini.backend.entity.RefTransactionType;
import org.shalini.backend.exception.NotFoundException;
import org.shalini.backend.mapper.CategoryMapper;
import org.shalini.backend.repository.CategoryRepository;
import org.shalini.backend.repository.RefTransactionTypeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final RefTransactionTypeRepository refTransactionTypeRepository;

    public Category save(CategoryRequest categoryRequest) {
        RefTransactionType refTransactionType = refTransactionTypeRepository
                .findById(categoryRequest.getRtt_id())
                .orElseThrow(() -> new NotFoundException("RefTransactionType not found with id: "
                        + categoryRequest.getRtt_id()));
        Category category = categoryMapper.toCategory(categoryRequest, refTransactionType);
        return categoryRepository.save(category);
    }

    public List<Category> getAll() {
        return categoryRepository.findAll();
    }
}
