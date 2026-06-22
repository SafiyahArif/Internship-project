# AGENTS

## Purpose
This repo is a simple Spring Boot backend for a student management service. It is built with Java 17 and Maven, and currently uses an in-memory list for student storage.

## Key files
- `pom.xml` — Maven build configuration; Spring Boot 4.0.6; Java 17; includes a PostgreSQL dependency.
- `HELP.md` — project notes and a package-name warning.
- `src/main/java/com/safiya/student_backend/StudentBackendApplication.java` — Spring Boot entry point.
- `src/main/java/com/safiya/student_backend/StudentController.java` — REST endpoints for `/students`.
- `src/main/java/com/safiya/student_backend/Student.java` — student model.
- `src/main/java/com/safiya/student_backend/HelloController.java` — root health/message endpoint.

## Build and run
- Windows: `./mvnw.cmd clean package`
- macOS/Linux: `./mvnw clean package`
- Run locally: `./mvnw spring-boot:run`
- Test: `./mvnw test`

## Architecture notes
- The API is currently in-memory only; `StudentController` holds students in a `List<Student>`.
- No JPA entities or repository layer are implemented yet, even though `postgresql` and `spring-boot-starter-data-jpa` are declared.
- The package is `com.safiya.student_backend` (underscore), not `com.safiya.student-backend`.

## API surface
- `GET /students`
- `POST /students`
- `PUT /students/{id}`
- `DELETE /students/{id}`
- `GET /` returns a simple text message.

## Useful context
- `HELP.md` describes project setup and the package-name issue.
- `pom.xml` contains the Maven parent and build plugin settings.
