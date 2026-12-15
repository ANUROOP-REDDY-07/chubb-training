import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products=[
{id:101,name:'Laptop',price:55000},
{id:102,name:'Smartphone',price:25000},
{id:103,name:'Monitor',price:12000},
{id:104,name:'keyboard',price:1500},
{id:105,name:'Mouse',price:800}
]
}
