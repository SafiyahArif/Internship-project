package com.safiya.student_backend;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;
import static org.junit.jupiter.api.Assertions.assertThrows;

public class StudentServiceTest {

        @Test
        void shouldReturnStudentById() {

                StudentRepository repository = Mockito.mock(StudentRepository.class);

                CourseRepository courseRepository = Mockito.mock(CourseRepository.class);

                StudentService service = new StudentService(
                                repository,
                                courseRepository);

                Student student = new Student();
                student.setId(1);
                student.setName("Hayley");

                when(repository.findById(1))
                                .thenReturn(Optional.of(student));

                Student result = service.getStudentById(1);

                assertEquals("Hayley", result.getName());
        }

        @Test
        void shouldThrowExceptionWhenStudentNotFound() {

                StudentRepository repository = Mockito.mock(StudentRepository.class);

                CourseRepository courseRepository = Mockito.mock(CourseRepository.class);

                StudentService service = new StudentService(
                                repository,
                                courseRepository);

                when(repository.findById(99))
                                .thenReturn(Optional.empty());

                assertThrows(
                                StudentNotFoundException.class,
                                () -> service.getStudentById(99));
        }

}