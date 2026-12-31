package org.shalini.backend.entity;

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
    private Long ttype_id;
    private String ttype_val;
    private Boolean ttype_opt;

}
