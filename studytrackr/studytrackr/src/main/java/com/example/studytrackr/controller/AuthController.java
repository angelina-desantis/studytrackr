package com.example.studytrackr.controller;

import com.example.studytrackr.dto.AuthResponseDTO;
import com.example.studytrackr.dto.LoginDTO;
import com.example.studytrackr.dto.RegisterDTO;
import com.example.studytrackr.model.User;
import com.example.studytrackr.repository.UserRepository;
import com.example.studytrackr.security.JWTGenerator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/*
This controller handles user registration and log-in authentication
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JWTGenerator jwtGenerator;

    @Autowired
    public AuthController(PasswordEncoder passwordEncoder,
                          UserRepository userRepository,
                          JWTGenerator jwtGenerator) {
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.jwtGenerator = jwtGenerator;
    }

    /*
    This method accepts a LoginDTO object from the frontend, checks if the user exists,
    checks if the password is correct, and then sends a JWT token if successful
     */
    @PostMapping("login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginDTO loginDTO) {
        User user = userRepository.findByEmail(loginDTO.getEmail())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        if (!passwordEncoder.matches(loginDTO.getPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        String token = jwtGenerator.generateToken(user.getEmail());

        return ResponseEntity.ok(new AuthResponseDTO(token, user.getId()));
    }

    /*
    This method accepts a RegisterDTO object from the frontend, checks if the user already exists,
    and if not, we create a new User object with the details from registerDTO, and hash the password
    before saving it in the database
     */
    @PostMapping("register")
    public ResponseEntity<String> register(@RequestBody RegisterDTO registerDTO) {
        if (userRepository.existsByEmail(registerDTO.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Email is already taken!");
        }

        User user = new User();
        user.setEmail(registerDTO.getEmail());
        user.setName(registerDTO.getName());
        user.setPassword(passwordEncoder.encode(registerDTO.getPassword()));

        userRepository.save(user);
        return ResponseEntity.status(HttpStatus.OK)
                .body("User successfully registered!");
    }
}
