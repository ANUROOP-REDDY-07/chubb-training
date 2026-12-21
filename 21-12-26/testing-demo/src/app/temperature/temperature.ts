import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  temperature = signal(24);

  increase() {
    this.temperature.update((value) => (value < 30 ? value + 1 : value));
  }

  decrease() {
    this.temperature.update((value) => (value > 16 ? value - 1 : value));
  }

  reset() {
    this.temperature.set(24);
  }
}
