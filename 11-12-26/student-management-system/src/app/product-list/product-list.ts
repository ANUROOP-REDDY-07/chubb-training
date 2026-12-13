import { Component } from '@angular/core';

export type ProductCategory = 'Electronics' | 'Accessories' | 'Furniture';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: ProductCategory;
}

@Component({
  selector: 'app-product-list',
  imports: [],
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  showProducts = true;
  selectedCategory: ProductCategory = 'Electronics';

  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, stock: 10, category: 'Electronics' },
    { id: 102, name: 'Smartphone', price: 25000, stock: 3, category: 'Electronics' },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0, category: 'Accessories' },
    { id: 104, name: 'Desk Chair', price: 12000, stock: 15, category: 'Furniture' },
    { id: 105, name: 'Mouse', price: 800, stock: 2, category: 'Accessories' },
  ];

  toggleShowProducts() {
    this.showProducts = !this.showProducts;
  }

  clearAllProducts() {
    this.products = [];
  }

  deleteProduct(id: number) {
    this.products = this.products.filter((p) => p.id !== id);
  }

  selectCategory(category: ProductCategory) {
    this.selectedCategory = category;
  }
}
