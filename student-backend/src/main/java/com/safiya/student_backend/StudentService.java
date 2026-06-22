package com.safiya.student_backend;

import org.springframework.stereotype.Service;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

@Service
public class StudentService {

    private final StudentRepository repository;

    public Student getStudentById(Integer id) {

        return repository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student with id " + id + " not found"));
    }

    private final CourseRepository courseRepository;

    public StudentService(
            StudentRepository repository,
            CourseRepository courseRepository) {

        this.repository = repository;
        this.courseRepository = courseRepository;
    }

    public Student updateStudent(int id, Student updatedStudent) {

        Student student = repository.findById(id).orElse(null);

        if (student != null) {
            student.setName(updatedStudent.getName());
            return repository.save(student);
        }

        return null;
    }

    public Student addStudent(Student student) {
        return repository.save(student);
    }

    public String deleteStudent(int id) {

        repository.deleteById(id);

        return "Student Deleted";
    }

    public Student getStudentByName(String name) {

        return repository.findByName(name)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student " + name + " not found"));
    }

    public Student enrollCourse(
            Integer studentId,
            Integer courseId) {

        Student student = repository.findById(studentId)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException(
                        "Course not found"));

        student.getCourses().add(course);

        return repository.save(student);
    }

    public Page<Student> getStudents(
            int page,
            int size) {

        return repository.findAll(
                PageRequest.of(page, size));
    }

    public List<Student> getStudentsSorted() {
        return repository.findAll(
                Sort.by("name"));
    }

    public List<Student> searchByKeyword(String keyword) {
        return repository.searchByKeyword(keyword);
    }

    public StudentDTO getStudentDTOById(Integer id) {

        Student student = getStudentById(id);

        return new StudentDTO(
                student.getId(),
                student.getName());
    }

    public List<Student> getAllStudents() {
        List<Student> students = repository.findAll();

        System.out.println("FOUND STUDENTS = " + students.size());

        return students;
    }

    public Student removeCourse(
            Integer studentId,
            Integer courseId) {

        Student student = repository.findById(studentId)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException(
                        "Course not found"));

        student.getCourses().remove(course);

        return repository.save(student);
    }

}