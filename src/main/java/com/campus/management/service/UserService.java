package com.campus.management.service;
import com.campus.management.entity.User;

import java.util.List;
import java.util.Optional;
public interface UserService {
    User saveUser(User user);

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    List<User> getAllUsers();
}
