import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-employeetable',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './employeetable.html',
  styleUrl: './employeetable.css',
})
export class EmployeetableValues {

users = [
  {
    id: 1,
    firstName: 'Manju',
    lastName: 'K',
    email: 'manju@gmail.com',
    phone: '9876543210',
    gender: 'Female'
  },
  {
    id: 2,
    firstName: 'Rahul',
    lastName: 'Sharma',
    email: 'rahul.sharma@gmail.com',
    phone: '9123456780',
    gender: 'Male'
  },
  {
    id: 3,
    firstName: 'Priya',
    lastName: 'Verma',
    email: 'priya.verma@gmail.com',
    phone: '9988776655',
    gender: 'Female'
  },
  {
    id: 4,
    firstName: 'Amit',
    lastName: 'Kumar',
    email: 'amit.kumar@gmail.com',
    phone: '9012345678',
    gender: 'Male'
  },
  {
    id: 5,
    firstName: 'Sneha',
    lastName: 'Patil',
    email: 'sneha.patil@gmail.com',
    phone: '8899776655',
    gender: 'Female'
  }
]
  



}

