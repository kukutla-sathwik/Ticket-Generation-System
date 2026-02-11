package com.backend.ticketgenerationsystem.entity;



import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "status_master")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatusMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "status_id")
    private Integer statusId;

    @Column(name = "status_code", nullable = false, unique = true, length = 40)
    private String statusCode;

    @Column(name = "status_name", nullable = false, unique = true, length = 60)
    private String statusName;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder;

    @Column(name = "is_admin_only", nullable = false)
    private Boolean isAdminOnly = false;

    @Column(name = "is_final", nullable = false)
    private Boolean isFinal = false;
}

