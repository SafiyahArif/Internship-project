package com.safiya.student_backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class StudentBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(StudentBackendApplication.class, args);
	}

	@Bean
	CommandLineRunner runner(
			BCryptPasswordEncoder encoder) {

		return args -> {
			System.out.println(
					encoder.encode("admin123"));
		};
	}

}
