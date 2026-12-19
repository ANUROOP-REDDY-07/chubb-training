import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ProductCard {
  id: number;
  title: string;
  price: string;
  category: string;
  tag: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  categories = ['All', 'Electronics', 'Books', 'Home & Kitchen', 'Courses'];

  deals: ProductCard[] = [
    { id: 1, title: 'Wireless Headphones', price: '₹1,999', category: 'Electronics', tag: 'Deal of the Day' },
    { id: 2, title: 'Clean Code Handbook', price: '₹699', category: 'Books', tag: 'Best Seller' },
    { id: 3, title: 'Electric Kettle', price: '₹1,299', category: 'Home & Kitchen', tag: 'Limited Time' },
    { id: 4, title: 'Angular Starter Pack', price: '₹2,499', category: 'Courses', tag: 'Popular' },
  ];

  recommendations: ProductCard[] = [
    { id: 5, title: 'Mechanical Keyboard', price: '₹3,499', category: 'Electronics', tag: 'Sponsored' },
    { id: 6, title: 'System Design Notes', price: '₹899', category: 'Books', tag: 'Top Rated' },
    { id: 7, title: 'Desk Lamp', price: '₹799', category: 'Home & Kitchen', tag: 'Save 20%' },
    { id: 8, title: 'SQL Practice Bundle', price: '₹1,499', category: 'Courses', tag: 'New' },
  ];
}
