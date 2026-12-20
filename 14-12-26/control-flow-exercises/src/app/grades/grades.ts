import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-grades',
  styleUrl: './grades.css',
  templateUrl: './grades.html',
})
export class Grades {
 students=[
  {name:'Rahul',marks:85},
  {name:'Anjali',marks:92},
  {name:'Vikram',marks:78},
  {name:'Priya',marks:88},
  {name:'Arjun',marks:12}
 ]
}
