import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees {
  employees=[
    {id:101,name:'Rahul'},
    {id:102,name:'Priya'},
    {id:103,name:'David'}
  ]
}
