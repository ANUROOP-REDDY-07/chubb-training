 import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ]),

    mobileNumber: new FormControl('', [
      Validators.required,
      this.mobileNumberMatch
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

 mobileNumberMatch(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  // Let Validators.required handle empty values
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const normalized = String(value).trim();
  const isValid = /^[6-9]\d{9}$/.test(normalized);

  return isValid ? null : { invalidMobileNumber: true };
}


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         