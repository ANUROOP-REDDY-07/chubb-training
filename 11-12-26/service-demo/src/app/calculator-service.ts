import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CalculatorService {
  serviceResult = signal<number | string>(0);

  serviceAdd(a: number, b: number) {
    const res = a + b;
    this.serviceResult.set(res);
    return res;
  }

  serviceSubtract(a: number, b: number) {
    const res = a - b;
    this.serviceResult.set(res);
    return res;
  }

  serviceMultiply(a: number, b: number) {
    const res = a * b;
    this.serviceResult.set(res);
    return res;
  }

  serviceDivide(a: number, b: number) {
    if (b === 0) {
      this.serviceResult.set('Cannot divide by 0');
      return null;
    }
    const res = a / b;
    this.serviceResult.set(res);
    return res;
  }
}
