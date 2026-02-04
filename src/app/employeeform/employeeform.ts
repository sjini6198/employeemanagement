import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employeeform',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './employeeform.html',
  styleUrl: './employeeform.css',
})
export class EmployeeformComponent {


  user = {
    name: '',
    place: '',
    email: '',
    phone: '',
    country:''
    
  };

  submitForm() {
    console.log(this.user);
    alert('Form submitted successfully');
  }
}

