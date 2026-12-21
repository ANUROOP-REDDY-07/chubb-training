import { Routes } from '@angular/router';
import { Courses } from './courses/courses';
import { CourseDetails } from './course-details/course-details';
import { Login } from './login/login';
import { authGuard } from './auth-guard';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'courses', component: Courses, canActivate: [authGuard] },
  { path: 'courses/:id', component: CourseDetails, canActivate: [authGuard] },
  { path: 'home', component: Home },
  { path: 'dashboard', component: Dashboard },
];
