package com.autochain.crypto_autochain_backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootTest
@EntityScan(basePackages = "com.autochain.crypto_autochain_backend.model")
@EnableJpaRepositories(basePackages = "com.autochain.crypto_autochain_backend.repository")
public class CryptoAutochainBackendApplicationTests {
    @Test
    void contextLoads() {
    }
}
