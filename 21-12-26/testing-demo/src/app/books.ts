import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Books {
  private books = 50;

  getAvailableBooks():number {
    return this.books;
  }

  addBooks(quantity: number):void {
    if (quantity <= 0) {
      return;
    }
    this.books += quantity;
  }

  borrowBooks(quantity: number):void {
    if (quantity <= 0 || this.books < quantity) {
      return;
    }
    this.books -= quantity;
  }

  returnBooks(quantity: number):void {
    if (quantity <= 0) {
      return;
    }
    this.books += quantity;
  }

  isAvailable(quantity: number):boolean {
    return quantity > 0 && this.books >= quantity;
  }
}
