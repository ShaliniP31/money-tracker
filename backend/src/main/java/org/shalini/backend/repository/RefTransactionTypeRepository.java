package org.shalini.backend.repository;

import org.shalini.backend.entity.RefTransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RefRepository extends JpaRepository<RefTransactionType, Long> {
}
