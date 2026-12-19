import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products = [
  { id: 1, name: 'Wireless Mouse', category: 'Electronics', price: '₹799' },
  { id: 2, name: 'USB-C Hub', category: 'Electronics', price: '₹1,499' },
  { id: 3, name: 'Atomic Habits', category: 'Books', price: '₹499' },
  { id: 4, name: 'Coffee Mug', category: 'Home', price: '₹299' },
  { id: 5, name: 'Notebook Pack', category: 'Stationery', price: '₹350' },
  { id: 6, name: 'Laptop Stand', category: 'Electronics', price: '₹1,199' },
];

}
