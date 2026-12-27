import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  @Input() students: Student[] = [];

  @Output() edit = new EventEmitter<Student>();
  @Output() delete = new EventEmitter<number>();

  editStudent(student: Student): void {
    this.edit.emit(student);
  }

  deleteStudent(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmed) {
      this.delete.emit(id);
    }
  }
}