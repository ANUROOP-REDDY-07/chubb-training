import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { startWith } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-work-experience',
  styleUrl: './employee-work-experience.css',
  templateUrl: './employee-work-experience.html',
})
export class EmployeeWorkExperience {
  employeeForm = new FormGroup({
    employeeName: new FormControl('', { nonNullable: true, validators: Validators.required }),
    email: new FormControl('', { nonNullable: true, validators: Validators.required }),
    experience: new FormArray([this.createExperience()]),
  });

  private formValue = toSignal(
    this.employeeForm.valueChanges.pipe(startWith(this.employeeForm.value)),
    { initialValue: this.employeeForm.value }
  );

  createExperience() {
    return new FormGroup({
      companyName: new FormControl('', { nonNullable: true, validators: Validators.required }),
      designation: new FormControl('', { nonNullable: true, validators: Validators.required }),
      yearsOfExperience: new FormControl<number | string>('', Validators.required),
      previousSalary: new FormControl<number | string>('', Validators.required),
    });
  }

  addExperience() {
    this.getExperience().push(this.createExperience());
  }

  getExperience(): FormArray<FormGroup> {
    return this.employeeForm.controls.experience;
  }

  removeExperience(index: number) {
    this.getExperience().removeAt(index);
  }

  totalCompanies = computed(() => {
    this.formValue();
    return this.getExperience().length;
  });

  totalExperienceYears = computed(() => {
    this.formValue();
    return this.getExperience().controls.reduce((sum, group) => {
      const raw = group.get('yearsOfExperience')?.value;
      const years = Number(raw);
      return sum + (Number.isFinite(years) ? years : 0);
    }, 0);
  });

  submitForm() {
    console.log(this.employeeForm.getRawValue());
  }
}
