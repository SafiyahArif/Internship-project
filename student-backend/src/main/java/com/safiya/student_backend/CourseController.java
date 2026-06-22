package com.safiya.student_backend;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/courses")
@Tag(name = "Course API", description = "Operations related to courses")
public class CourseController {

    private final CourseRepository repository;

    public CourseController(CourseRepository repository) {
        this.repository = repository;
    }

    @Operation(summary = "Get all courses", description = "Returns all available courses")
    @GetMapping
    public List<Course> getCourses() {
        return repository.findAll();
    }

    @Operation(summary = "Create course", description = "Adds a new course")
    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        return repository.save(course);
    }

    @GetMapping("/count")
    public long getCourseCount() {
        return repository.count();
    }

    
}

