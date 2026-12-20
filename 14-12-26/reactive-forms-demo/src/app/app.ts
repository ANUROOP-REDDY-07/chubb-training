import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveEmployee} from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { EmployeeWorkExperience } from './employee-work-experience/employee-work-experience';
import { AccountRegistration } from './account-registration/account-registration';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
@Component({
  imports: [ReactiveEmployee, EmployeeSkills,PurchaseOrder,EmployeeWorkExperience,AccountRegistration,RxjsDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-forms-demo');
}
