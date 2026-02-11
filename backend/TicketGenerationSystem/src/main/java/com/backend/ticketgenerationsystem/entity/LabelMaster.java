package com.backend.ticketgenerationsystem.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "labels_master")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LabelMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "label_id")
    private Integer labelId;

    @Column(name = "label_code", nullable = false, unique = true, length = 30)
    private String labelCode;

    @Column(name = "label_name", nullable = false, unique = true, length = 50)
    private String labelName;
}
