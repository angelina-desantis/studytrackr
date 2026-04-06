package com.example.studytrackr.model;

import jakarta.persistence.*;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

@Entity

/*
This constraint makes it so that only one of name or userID needs to be unique, which enables:
1) The same user must have DIFFERENT subject names, since duplicate subjects doesn't make sense

2) Different users CAN have the same subject name, since it doesn't make sense to restrict
what subject a user can create based on what another user has
 */
@Table(
        uniqueConstraints =
                @UniqueConstraint(columnNames = {"name", "userID"})
)
public class Subject {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String name;

    /*
    This specifies the Many Subject to One User relationship
    Will add the userID as a foreign key column in the subject table
     */
    @ManyToOne
    @JoinColumn(name = "user_id")
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;

    public Long getId() { 
    	return id; 
    }

    public void setId(Long id) {
        this.id = id;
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
