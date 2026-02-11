package com.backend.ticketgenerationsystem.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "auth_logs")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class AuthLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "auth_log_id")
    private Long authLogId;

    @Column(name = "email_used", nullable = false, length = 255)
    private String emailUsed;

    @Column(name = "failure_reason", nullable = false, length = 255)
    private String failureReason;

    @Column(name = "ip_address", length = 45)
    private String ipAddress;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
