import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet,RouterLink} from '@angular/router';
import { Calculator } from './calculator/calculator';
import { CalculatorService } from './calculator-service';
import { Employee } from './employee';

@Component({
  imports: [RouterLink,RouterOutlet, Calculator, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('service-demo');

  private employeeList = inject(Employee);
  employees = this.employeeList.getEmployees();

  calculatorService = inject(CalculatorService);
  num1 = signal<number>(0);
  num2 = signal<number>(0);
}
