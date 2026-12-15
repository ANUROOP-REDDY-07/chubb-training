import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  activatedRoute=inject(ActivatedRoute);
  router=inject(Router);

  pid=this.activatedRoute.snapshot.paramMap.get('id');

  goBack(){
    this.router.navigate(['/products'])
  }
}
