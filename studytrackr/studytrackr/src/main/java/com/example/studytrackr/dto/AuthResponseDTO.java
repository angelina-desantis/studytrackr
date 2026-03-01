package com.example.studytrackr.dto;

/*
This holds the token created when a user logs in.
 */
public class AuthResponseDTO {
    private String token;

    public AuthResponseDTO(String token) {
        this.token = token;
    }

    public String getToken() {
        return token;
    }
}
