import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Input() student: Student = {
    id: 0,
    fullName: '',
    email: '',
    course: '',
    age: 18
  };

  @Output() save = new EventEmitter<Student>();

  submitForm(): void {
    this.save.emit({ ...this.student });
  }
}
