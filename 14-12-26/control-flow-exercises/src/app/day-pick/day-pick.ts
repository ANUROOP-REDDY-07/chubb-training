import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-day-pick',
  styleUrl: './day-pick.css',
  templateUrl: './day-pick.html',
})
export class DayPick {
  days=[1,2,3,4,5,6,7,8];
  day=signal(1);


  setDay(day:number){
    this.day.set(day);
  }
}
