import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  employeeId=101;
  employeeName="Anuroop Reddy";
  salary=100000;
  designation="Senior Software Architect";
  department="IT";
  experience=18;

  // isDisabled=false;
  // website='https://www.linkedin.com/in/anuroop-reddy-1a0b3a1a/';

    // Salary=85000;
    // increaseSalary(){
    //   this.Salary=this.Salary+5000;
    // }

    // decreaseSalary(){
    //   this.Salary=this.Salary-5000;
    // }

    // resetSalary(){
    //   this.Salary=85000;
    // }

    updateEmployeeDetails(){
      console.log("Employee Details Updated");
    }
}
