package com.safiya.student_backend;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    public List<Course> getAllCourses() {
        return repository.findAll();
    }

    public Course addCourse(Course course) {
        return repository.save(course);
    }

    public Student removeCourse(
            Integer studentId,
            Integer courseId) {

        Student student = studentRepository
                .findById(studentId)
                .orElseThrow();

        Course course = courseRepository
                .findById(courseId)
                .orElseThrow();

        student.getCourses().remove(course);

        return studentRepository.save(student);
    }
}