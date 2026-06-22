package com.safiya.student_backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.util.*;

@RestController
@RequestMapping("/students")
@Tag(name = "Student API", description = "Operations related to students")
public class StudentController {

    private final List<Student> students = new ArrayList<>();
    private final StudentService service;

    @Autowired
    public StudentController(StudentService service) {
        this.service = service;
    }

    @Operation(summary = "Get all students", description = "Returns a list of all students")
    @GetMapping
    public List<Student> getStudents() {
        return service.getAllStudents();
    }

    @Operation(summary = "Create student", description = "Adds a new student to the database")
    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return service.addStudent(student);
    }

    @Operation(summary = "Update student", description = "Updates an existing student by ID")
    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable int id,
            @RequestBody Student student) {

        return service.updateStudent(id, student);
    }

    @Operation(summary = "Delete student", description = "Deletes a student by ID")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable int id) {

        service.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Get student DTO", description = "Returns student information using a DTO")
    @GetMapping("/dto/{id}")
    public StudentDTO getStudentDTO(@PathVariable Integer id) {
        return service.getStudentDTOById(id);
    }

    @GetMapping("/{id}")
    public Student getStudentById(
            @PathVariable Integer id) {

        return service.getStudentById(id);
    }

    @PostMapping("/{studentId}/courses/{courseId}")
    public Student enrollCourse(
            @PathVariable Integer studentId,
            @PathVariable Integer courseId) {

        return service.enrollCourse(
                studentId,
                courseId);
    }

    @DeleteMapping("/{studentId}/courses/{courseId}")
    public Student removeCourse(
            @PathVariable Integer studentId,
            @PathVariable Integer courseId) {

        return service.removeCourse(
                studentId,
                courseId);
    }
}