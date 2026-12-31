package org.shalini.backend.repository;

import org.shalini.backend.entity.RefTransactionType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RefRepository extends JpaRepository<RefTransactionType, Long> {
}
