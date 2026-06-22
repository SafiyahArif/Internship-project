package com.safiya.student_backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface StudentRepository
        extends JpaRepository<Student, Integer> {

    Optional<Student> findByName(String name);

    @Query("SELECT s FROM Student s WHERE s.name LIKE %:keyword%")
    List<Student> searchByKeyword(String keyword);
}