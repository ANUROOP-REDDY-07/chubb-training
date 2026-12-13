import { Component, inject, signal } from '@angular/core';
import { Employee } from './employee';

import {Calculator} from './calculator/calculator';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, Calculator],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('service-demo');
  employeeList = inject(Employee);
  employees = this.employeeList.getEmployees();
}
