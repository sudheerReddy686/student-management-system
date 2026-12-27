# Student Management System

A Full-Stack Student Management System developed using
Angular, Spring Boot, PostgreSQL, and REST APIs.

## Technologies Used

### Frontend
- Angular
- TypeScript
- HTML
- CSS

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Maven

### Database
- PostgreSQL

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## Features

- Add new students
- View all students
- Search students
- Update student details
- Delete students
- Form validation
- REST API integration
- PostgreSQL database persistence

## Project Structure

student-management-system/
  frontend/
    student-management-ui/
  backend/
    student-management-boot/

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| POST | /api/students | Add a student |
| PUT | /api/students/{id} | Update a student |
| DELETE | /api/students/{id} | Delete a student |

## Database Configuration

Create a PostgreSQL database named:

student_management

Configure the database connection in:

application.properties

Set the DB_PASSWORD environment variable.

## Run Backend

Navigate to:

backend/student-management-boot

Run:

```bash
mvn spring-boot:run
```

Backend URL:

http://localhost:8080

## Run Frontend

Navigate to:

frontend/student-management-ui

Run:

```bash
npm install
npx ng serve --port 4200
```

Frontend URL:

http://localhost:4200

## Author

Your Name