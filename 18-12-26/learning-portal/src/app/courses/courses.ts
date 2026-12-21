import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Course {
  id: number;
  name: string;
  category: string;
  duration: string;
  fee: string;
}

@Component({
  selector: 'app-courses',
  imports: [RouterLink],
  templateUrl: './courses.html',
})
export class Courses {
  categories = ['All', 'Development', 'Cloud', 'Database'];
  selectedCategory = 'All';

  courses: Course[] = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: '₹5,000' },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: '₹4,000' },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: '₹3,500' },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: '₹4,500' },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: '₹3,000' },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: '₹2,500' },
  ];

  get filteredCourses(): Course[] {
    if (this.selectedCategory === 'All') {
      return this.courses;
    }
    return this.courses.filter((c) => c.category === this.selectedCategory);
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }
}
