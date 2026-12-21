import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';

  onLogin() {
    if (this.auth.login(this.username, this.password)) {
      this.error = '';
      this.router.navigate(['/courses']);
    } else {
      this.error = 'Invalid username or password';
    }
  }
}
