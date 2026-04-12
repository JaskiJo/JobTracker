package com.jobtracker.Jobtracker.service;

import com.jobtracker.Jobtracker.model.Application;
import com.jobtracker.Jobtracker.model.User;
import com.jobtracker.Jobtracker.repository.ApplicationRepository;
import com.jobtracker.Jobtracker.repository.UserRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Application> getAllForUser(Long userId) {
        return applicationRepository.findByUserId(userId);
    }

    @Transactional
    public Application create(Application app, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));
        app.setUser(user);
        app.setDateApplied(LocalDate.now());
        return applicationRepository.save(app);
    }

    @Transactional
    public Application updateStatus(Long id, String newStatus) {
        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found: " + id));
        app.setStatus(newStatus);
        return applicationRepository.save(app);
    }

    @Transactional
    public void delete(Long id) {
        applicationRepository.deleteById(id);
    }
}