package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.AccountStatus;
import com.backend.ticketgenerationsystem.entity.User;
import com.backend.ticketgenerationsystem.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByUsername(String username);

    List<User> findAllByAccountStatus(AccountStatus accountStatus);



    List<User> findAllByOrderByCreatedAtDesc();


    List<User> findAllByRoleAndAccountStatus(UserRole role, AccountStatus accountStatus);
}
