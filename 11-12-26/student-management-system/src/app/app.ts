import { Component, computed, signal } from '@angular/core';
import { Marks, Student } from './student/student';
import {DecimalPipe} from '@angular/common' 
import { ProductList } from './product-list/product-list';  

const INITIAL_MARKS: Marks = {
  mathematics: 80,
  science: 90,
  english: 70,
};

const MAX_MARKS = 300;

@Component({
  selector: 'app-root',
  imports: [Student, DecimalPipe,ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})    

export class App {
  name = 'Anuroop Reddy';
  marks = signal<Marks>({ ...INITIAL_MARKS });

  totalMarks = computed(
    () => this.marks().mathematics + this.marks().science + this.marks().english
  );

  percentage = computed(() => (this.totalMarks() / MAX_MARKS) * 100);

  result = computed(() => (this.percentage() >= 40 ? 'PASS' : 'FAIL'));

  onMarksChange(updated: Marks) {
    this.marks.set(updated);
  }

  onResetMarks() {
    this.marks.set({ ...INITIAL_MARKS });
  }
}
