package com.example.studytrackr.controller;

import com.example.studytrackr.model.Subject;
import com.example.studytrackr.repository.SubjectRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/subjects")
@CrossOrigin(origins = "http://localhost:3000")


public class SubjectController {

    private final SubjectRepository repo;

    public SubjectController(SubjectRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Subject> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Subject create(@RequestBody Subject subject) {
        return repo.save(subject);
    }
}