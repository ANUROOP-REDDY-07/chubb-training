import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Grades } from './grades/grades';
import { Product } from './product/product';
import { DayPick } from './day-pick/day-pick';
import { CityManagement } from './city-management/city-management';

@Component({
  imports: [Grades, Product, DayPick, CityManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('control-flow-exercises');
}
