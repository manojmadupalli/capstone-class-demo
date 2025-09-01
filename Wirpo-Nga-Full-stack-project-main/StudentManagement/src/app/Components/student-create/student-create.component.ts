import { Component, NgModule } from '@angular/core';
import { StudentService } from '../../Services/student.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-student-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-create.component.html',
  styleUrls: ['./student-create.component.css']
})
export class StudentCreateComponent {
  // Component logic here
  student = {
    Id: 0,
    Name: '',
    Email: ''
  };

  constructor(private studentService: StudentService) {}

  createStudent(): void {
    this.studentService.createStudent(this.student).subscribe(
      (response) => {
        console.log('Student created successfully:', response);
      },
      (error) => {
        console.error('Error creating student:', error);
      }
    );
  }

}
