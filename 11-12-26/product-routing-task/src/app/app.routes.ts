import { Routes } from '@angular/router';
import { RouterOutlet,RouterLink } from '@angular/router';
import { App } from './app';
import { ProductDetails } from './product-details/product-details';
import { Products } from './products/products';

export const routes: Routes = [
    {path:'',component:App},
    {path:'products',component:Products},
    {path:'products/:id',component:ProductDetails}
];
