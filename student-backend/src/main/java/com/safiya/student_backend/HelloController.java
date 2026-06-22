package com.safiya.student_backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

   @GetMapping("")
public String hello() {
    return "This is the backend of the student management system";
}
}