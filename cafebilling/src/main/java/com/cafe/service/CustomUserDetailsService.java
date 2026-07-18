package com.cafe.service;


import com.cafe.entity.User;
import com.cafe.repository.UserRepository;


import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.stereotype.Service;



@Service
public class CustomUserDetailsService 
        implements UserDetailsService {



    @Autowired
    private UserRepository userRepository;



    @Override
    public UserDetails loadUserByUsername(
            String email
    ) throws UsernameNotFoundException {



        User user = userRepository.findByEmail(email);



        if(user == null) {

            throw new UsernameNotFoundException(
                    "User not found"
            );

        }



        return org.springframework.security.core.userdetails.User
                .builder()



                .username(
                        user.getEmail()
                )



                .password(
                        user.getPassword()
                )



                /*
                 * Database role:
                 *
                 * ADMIN
                 * CASHIER
                 *
                 * Spring Security converts:
                 *
                 * ROLE_ADMIN
                 * ROLE_CASHIER
                 */
                .roles(
                        user.getRole()
                )



                .build();
        

    }

}