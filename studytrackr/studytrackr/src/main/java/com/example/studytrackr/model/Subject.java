package com.example.studytrackr.model;

import jakarta.persistence.*;


@Entity
public class Subject {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne
    @JoinColumn(name = "userID")
    private User user;

    public Subject() {}

    public Subject(String name) {
        this.name = name;
    }

    public Long getId() { 
    	return id; 
    }

    public String getName() { 
    	return name; 
    }

    public void setName(String name) { 
    	this.name = name; 
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }
}