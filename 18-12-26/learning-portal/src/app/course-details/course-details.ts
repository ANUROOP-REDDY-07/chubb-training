import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-course-details',
  imports: [],
  templateUrl: './course-details.html',
})
export class CourseDetails {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  courseId = this.route.snapshot.paramMap.get('id');

  goBack() {
    this.router.navigate(['/courses']);
  }
}
