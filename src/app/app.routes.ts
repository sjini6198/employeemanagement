import { Routes } from '@angular/router';
import { EmployeeformComponent } from './employeeform/employeeform';
import { EmployeetableValues } from './employeetable/employeetable';
import { EmployeecardValues } from './employeecard/employeecard';

export const routes: Routes = [
  { path: '', redirectTo: 'employeetable', pathMatch: 'full' },
  { path: 'employeeform', component: EmployeeformComponent },
  { path: 'employeetable', component: EmployeetableValues },
  { path: 'employeecard', component: EmployeecardValues }
];
