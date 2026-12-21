import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';
import { Temperature } from './temperature/temperature';
import { Product } from './product/product';

@Component({
  imports: [RouterOutlet,Counter,Temperature,Product],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('testing-demo');
}
