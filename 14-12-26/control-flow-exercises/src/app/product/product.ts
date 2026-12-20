import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  products=[
    {id:101,name:'Laptop',stock:10},
    {id:102,name:'Mouse',stock:0},
    {id:103,name:'keyboard',stock:3},
    {id:104,name:'Monitor',stock:15}
  ];

  purchaseProduct(productId: number) {
    const product = this.products.find(p => p.id === productId);
    if (product && product.stock > 0) {
      product.stock--;
    }
  }
}
