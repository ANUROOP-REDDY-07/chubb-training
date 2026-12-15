import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CalculatorService {
  result = signal<number | string>(0);

  add(a: number, b: number) {
    const res = a + b;
    this.result.set(res);
    return res;
  }

  subtract(a: number, b: number) {
    const res = a - b;
    this.result.set(res);
    return res;
  }

  multiply(a: number, b: number) {
    const res = a * b;
    this.result.set(res);
    return res;
  }

  divide(a: number, b: number) {
    if (b === 0) {
      this.result.set('Cannot divide by 0');
      return null;
    }
    const res = a / b;
    this.result.set(res);
    return res;
  }
}
