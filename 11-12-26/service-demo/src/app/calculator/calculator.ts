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
  result = this.calcService.serviceResult;

  add() {
    this.calcService.serviceAdd(this.a ?? 0, this.b ?? 0);
  }

  subtract() {
    this.calcService.serviceSubtract(this.a ?? 0, this.b ?? 0);
  }

  multiply() {
    this.calcService.serviceMultiply(this.a ?? 0, this.b ?? 0);
  }

  divide() {
    this.calcService.serviceDivide(this.a ?? 0, this.b ?? 0);
  }
}
