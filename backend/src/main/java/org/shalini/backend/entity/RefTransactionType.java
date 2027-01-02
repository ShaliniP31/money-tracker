package org.shalini.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import org.hibernate.annotations.Immutable;

@Entity
@Data
@Immutable
@Table(name = "ref_transaction_type")
public class RefTransactionType {

    @Id
    @Column(name = "id", insertable = false, updatable = false)
    private Long id;

    @Column(name = "value", insertable = false, updatable = false)
    private String value;

    @Column(name = "default_option", insertable = false, updatable = false)
    private Boolean defaultOption;

}
