package com.autochain.crypto_autochain_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.autochain.crypto_autochain_backend.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    // Custom query methods, if any
}
