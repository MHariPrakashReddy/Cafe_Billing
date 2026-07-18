package com.cafe.serviceimpl;

import com.cafe.entity.User;
import com.cafe.repository.UserRepository;
import com.cafe.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.cafe.dto.LoginRequest;
import com.cafe.dto.LoginResponse;
import com.cafe.security.JwtUtil;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {
	
	@Autowired
	private JwtUtil jwtUtil;

	@Autowired
	private PasswordEncoder passwordEncoder;
	
    @Autowired
    private UserRepository repository;

    @Override
    public User saveUser(User user) {
    	user.setPassword(passwordEncoder.encode(user.getPassword()));
    	return repository.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return repository.findAll();
    }

    @Override
    public User getUserById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public User updateUser(Integer id, User user) {

        User oldUser = repository.findById(id).orElse(null);

        if (oldUser != null) {
            oldUser.setName(user.getName());
            oldUser.setEmail(user.getEmail());
            oldUser.setPassword(user.getPassword());
            oldUser.setContactNumber(user.getContactNumber());
            oldUser.setRole(user.getRole());
            oldUser.setStatus(user.getStatus());

            return repository.save(oldUser);
        }

        return null;
    }

    @Override
    public void deleteUser(Integer id) {
        repository.deleteById(id);
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        User dbUser = repository.findByEmail(request.getEmail());

        if (dbUser == null) {
            return new LoginResponse(null, "User not found");
        }

        if (!passwordEncoder.matches(request.getPassword(), dbUser.getPassword())) {
            return new LoginResponse(null, "Invalid Password");
        }

        String token = jwtUtil.generateToken(dbUser.getEmail());

        return new LoginResponse(token, "Login Successful");
    }
    
}