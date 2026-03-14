package com.example.studytrackr.model;

import jakarta.persistence.*;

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

    @Column(nullable = false)
    private String name;

    /*
    This specifies the Many Subject to One User relationship
    Will add the userID as a foreign key column in the subject table
     */
    @ManyToOne
    @JoinColumn(name = "userID")
    private User user;

    /*
    We want to be able to delete subjects, but still keep the data integrity of the StudySession table (FK not null).
    This flag shows whether a session was deleted.
    If deleted, it won't be accessible in the dropdown menu in the Timer page.
    If deleted, users can still filter their study sessions by historical subjects.
     */
    private boolean deleted;

    public Subject() {
        this.deleted = false;
    }

    public Subject(String name) {
        this.name = name;
    }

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

    public boolean isDeleted() {
        return deleted;
    }

    public void setDeleted(boolean deleted) {
        this.deleted = deleted;
    }
}
