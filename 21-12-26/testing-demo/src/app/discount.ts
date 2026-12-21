import { Service } from '@angular/core';

@Service()
export class Discount {

    getDiscountPercentage():number{
        return 10;
    }
}
