package com.cafe.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.cafe.dto.LoginRequest;
import com.cafe.dto.LoginResponse;
import com.cafe.entity.User;
import com.cafe.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService service;

    /**
     * User Registration
     *
     * Accessible without authentication.
     */
    @PostMapping("/signup")
    public User signup(@Valid @RequestBody User user) {

        return service.saveUser(user);

    }

    /**
     * User Login
     *
     * Accessible without authentication.
     */
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        return service.login(request);

    }

    /**
     * Get All Users
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/get")
    public List<User> getUsers() {

        return service.getAllUsers();

    }

    /**
     * Get User By Id
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/{id}")
    public User getUser(@PathVariable Integer id) {

        return service.getUserById(id);

    }

    /**
     * Update User
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/update/{id}")
    public User updateUser(
            @PathVariable Integer id,
            @RequestBody User user) {

        return service.updateUser(id, user);

    }

    /**
     * Delete User
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/delete/{id}")
    public String deleteUser(@PathVariable Integer id) {

        service.deleteUser(id);

        return "User Deleted Successfully";

    }

}