import { Component, effect, input, output, signal } from '@angular/core';

export interface Marks {
  mathematics: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-student',
  templateUrl: './student.html',
  styleUrl: './student.css',
})

export class Student {
  // Inputs from parent
  mathematicsInput = input<number>(80);
  scienceInput = input<number>(90);
  englishInput = input<number>(70);

  // Outputs to parent
  marksChange = output<Marks>();
  resetMarks = output<void>();

  // Local editable state
  mathematics = signal(80);
  science = signal(90);
  english = signal(70);

  constructor() {
    // Keep local signals synced if parent inputs change
    effect(() => {
      this.mathematics.set(this.mathematicsInput());
      this.science.set(this.scienceInput());
      this.english.set(this.englishInput());
    });
  }

  private emitMarks() {
    this.marksChange.emit({
      mathematics: this.mathematics(),
      science: this.science(),
      english: this.english(),
    });
  }

  increaseMathematicsScore() {
    this.mathematics.update((v) => Math.min(100, v + 1));
    this.emitMarks();
  }

  decreaseMathematicsScore() {
    this.mathematics.update((v) => Math.max(0, v - 1));
    this.emitMarks();
  }

  increaseScienceScore() {
    this.science.update((v) => Math.min(100, v + 1));
    this.emitMarks();
  }

  decreaseScienceScore() {
    this.science.update((v) => Math.max(0, v - 1));
    this.emitMarks();
  }

  increaseEnglishScore() {
    this.english.update((v) => Math.min(100, v + 1));
    this.emitMarks();
  }

  decreaseEnglishScore() {
    this.english.update((v) => Math.max(0, v - 1));
    this.emitMarks();
  }

  onReset() {
    this.resetMarks.emit();
  }
}
