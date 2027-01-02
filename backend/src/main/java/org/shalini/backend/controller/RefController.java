package org.shalini.backend.controller;

import lombok.RequiredArgsConstructor;
import org.shalini.backend.entity.RefTransactionType;
import org.shalini.backend.repository.RefTransactionTypeRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("v1/ref")
public class RefController {

    private final RefTransactionTypeRepository refTransactionTypeRepository;

    @GetMapping("/transactionTypes")
    public List<RefTransactionType> getAllTransactionTypes() {
        return refTransactionTypeRepository.findAll();
    }
}
