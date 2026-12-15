import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {
  activatedRoute=inject(ActivatedRoute);

  router=inject(Router)

  empId=this.activatedRoute.snapshot.paramMap.get('id');

  goBack(){
    this.router.navigate(['/employees']);
  }




}
