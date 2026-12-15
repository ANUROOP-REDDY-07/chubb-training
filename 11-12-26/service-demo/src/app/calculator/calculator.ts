import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculatorService } from '../calculator-service';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
})
export class Calculator {
  private calcService = inject(CalculatorService);

  a: number | null = null;
  b: number | null = null;
  result = this.calcService.result;

  add() {
    this.calcService.add(this.a ?? 0, this.b ?? 0);
  }

  subtract() {
    this.calcService.subtract(this.a ?? 0, this.b ?? 0);
  }

  multiply() {
    this.calcService.multiply(this.a ?? 0, this.b ?? 0);
  }

  divide() {
    this.calcService.divide(this.a ?? 0, this.b ?? 0);
  }
}
