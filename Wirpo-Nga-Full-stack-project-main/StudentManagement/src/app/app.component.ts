import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { StudentListComponent } from "./Components/student-list/student-list.component";
import { StudentCreateComponent } from "./Components/student-create/student-create.component";

@Component({
  selector: 'app-root',
  imports: [ StudentListComponent, StudentCreateComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'StudentManagement';
}
