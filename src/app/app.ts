import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
 
import { Menu } from './menu/menu';
// import { EmployeecardValues } from './employeecard/employeecard';
// import { EmployeeformComponent } from './employeeform/employeeform';
// import { EmployeetableValues } from './employeetable/employeetable';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Menu],
  standalone:true,
  styleUrl: './app.css',
  templateUrl:'./app.html'
})
export class App {
  protected readonly title = signal('EmployeeManagementSystem');
}
