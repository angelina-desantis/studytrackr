package com.example.studytrackr.dto;

/*
This holds the token created when a user logs in.
 */
public class AuthResponseDTO {
    private String token;
    private Long id;

    public AuthResponseDTO(String token, Long id) {
    	this.token = token;
        this.id = id;
        
    }

    public String getToken() {
        return token;
    }
    
    public Long getId() {
    	return id;
    }
}
