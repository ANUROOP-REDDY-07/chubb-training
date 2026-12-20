import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators,
} from '@angular/forms';

type AddressGroup = FormGroup<{
  street: FormControl<string>;
  city: FormControl<string>;
  state: FormControl<string>;
  zip: FormControl<string>;
}>;

@Component({
  selector: 'app-employee-skills',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './employee-skills.html',
  styleUrl: './employee-skills.css',
})
export class EmployeeSkills {
  readonly maxAddresses = 5;

  employeeForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),

    skills: new FormArray([
      new FormControl('', { nonNullable: true, validators: Validators.required }),
    ]),

    address: new FormArray<AddressGroup>([
      this.createAddressGroup(),
    ]),
  });

  get skills() {
    return this.employeeForm.controls.skills;
  }

  get address() {
    return this.employeeForm.controls.address;
  }

  private createAddressGroup(): AddressGroup {
    return new FormGroup({
      street: new FormControl('', { nonNullable: true, validators: Validators.required }),
      city: new FormControl('', { nonNullable: true, validators: Validators.required }),
      state: new FormControl('', { nonNullable: true, validators: Validators.required }),
      zip: new FormControl('', { nonNullable: true, validators: Validators.required }),
    });
  }

  addSkill() {
    this.skills.push(
      new FormControl('', { nonNullable: true, validators: Validators.required })
    );
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  addAddress() {
    if (this.address.length >= this.maxAddresses) {
      return;
    }
    this.address.push(this.createAddressGroup());
  }

  removeAddress(index: number) {
    this.address.removeAt(index);
  }

    clearAllAddresses() {
    this.address.clear();
  }


  submitForm() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}
