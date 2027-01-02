package org.shalini.backend.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.shalini.backend.dto.CategoryRequest;
import org.shalini.backend.entity.Category;
import org.shalini.backend.entity.RefTransactionType;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdDate", expression = "java(java.time.LocalDate.now())")
    Category toCategory(CategoryRequest categoryRequest, RefTransactionType refTransactionType);
}
