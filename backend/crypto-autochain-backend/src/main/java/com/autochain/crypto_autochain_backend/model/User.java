package com.autochain.crypto_autochain_backend.model;

import javax.persistence.Entity;
import javax.persistence.Id;

@Entity
public class User {

    @Id
    private Long id;

    private String username;
    private String password; // Hashed password
    private String email;

    public String getUsername (Long id) {
        return username;
    }

    public void setUsername (Long id, String username) {
        this.username = username;
    }
}