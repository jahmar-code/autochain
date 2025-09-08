package com.autochain.crypto_autochain_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EntityScan("com.autochain.crypto_autochain_backend.model") // Adjust package name if needed
@EnableJpaRepositories("com.autochain.crypto_autochain_backend.repository")
public class CryptoAutochainBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(CryptoAutochainBackendApplication.class, args);
    }
}
