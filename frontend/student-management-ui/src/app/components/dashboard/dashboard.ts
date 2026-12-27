import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

import { StudentForm } from '../student-form/student-form';
import { StudentList } from '../student-list/student-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StudentForm,
    StudentList
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  students: Student[] = [];
  filteredStudents: Student[] = [];

  searchText = '';
  message = '';

  currentStudent: Student = this.emptyStudent();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  emptyStudent(): Student {
    return {
      id: 0,
      fullName: '',
      email: '',
      course: '',
      age: 18
    };
  }
loadStudents(): void {
  this.studentService.getStudents().subscribe({
    next: (data) => {
      console.log('Students received:', data);

      this.students = data;
      this.searchStudents();
    },
    error: (error) => {
      console.error('Error loading students:', error);
      this.message = 'Error: Unable to load students.';
    }
  });
}


  saveStudent(student: Student): void {

    const duplicate = this.students.some(existing =>
      existing.email.toLowerCase() === student.email.toLowerCase() &&
      existing.id !== student.id
    );

    if (duplicate) {
      this.message = 'Error: Email already exists!';
      return;
    }

    if (student.id === 0) {

      const { id, ...newStudent } = student;

      this.studentService.addStudent(newStudent).subscribe({
        next: () => {
          this.message = 'Student added successfully!';
          this.currentStudent = this.emptyStudent();
          this.loadStudents();
        },
        error: () => {
          this.message = 'Error: Unable to add student.';
        }
      });

    } else {

      this.studentService.updateStudent(student).subscribe({
        next: () => {
          this.message = 'Student updated successfully!';
          this.currentStudent = this.emptyStudent();
          this.loadStudents();
        },
        error: () => {
          this.message = 'Error: Unable to update student.';
        }
      });
    }
  }

  editStudent(student: Student): void {
    this.currentStudent = { ...student };
    this.message = '';
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.message = 'Student deleted successfully!';
        this.loadStudents();
      },
      error: () => {
        this.message = 'Error: Unable to delete student.';
      }
    });
  }

  searchStudents(): void {
    const keyword = this.searchText.toLowerCase().trim();

    this.filteredStudents = this.students.filter(student =>
      student.fullName.toLowerCase().includes(keyword) ||
      student.email.toLowerCase().includes(keyword) ||
      student.course.toLowerCase().includes(keyword)
    );
  }
}