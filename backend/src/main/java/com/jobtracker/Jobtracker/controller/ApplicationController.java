package com.jobtracker.Jobtracker.controller;

import com.jobtracker.Jobtracker.model.Application;
import com.jobtracker.Jobtracker.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @GetMapping
    public List<Application> getAll(@RequestParam Long userId) {
        return applicationService.getAllForUser(userId);
    }

    @PostMapping
    public Application create(@RequestBody Application app,
                               @RequestParam Long userId) {
        return applicationService.create(app, userId);
    }

    @PutMapping("/{id}/status")
    public Application updateStatus(@PathVariable Long id,
                                     @RequestParam String status) {
        return applicationService.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        applicationService.delete(id);
    }
}
