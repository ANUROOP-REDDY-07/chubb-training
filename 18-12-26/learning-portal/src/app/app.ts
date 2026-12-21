import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
})
export class App {
  router = inject(Router);
  auth = inject(Auth);

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
