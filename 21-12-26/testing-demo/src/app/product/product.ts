import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  price=signal(2000);
  discountService=inject(Discount);

  calculateFinalPrice(){
    let discount=this.discountService.getDiscountPercentage();
    let finalPrice=this.price()-(this.price()*discount)/100;
    this.price.set(finalPrice);
  }
}
