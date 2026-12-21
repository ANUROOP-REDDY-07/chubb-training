import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product],
    }).compileComponents();
  });

  async function setupWithDiscount(percentage: number) {
    TestBed.overrideProvider(Discount, {
      useValue: { getDiscountPercentage: () => percentage },
    });
    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    await fixture.whenStable();
  }

  it('should create', async () => {
    await setupWithDiscount(0);
    expect(component).toBeTruthy();
  });

  it('should calculate final price with 10% discount', async () => {
    await setupWithDiscount(10);
    component.calculateFinalPrice();
    expect(component.price()).toBe(1800);
  });

  it('should calculate final price with 25% discount', async () => {
    await setupWithDiscount(25);
    component.calculateFinalPrice();
    expect(component.price()).toBe(1500);
  });

  it('should calculate final price with 0% discount', async () => {
    await setupWithDiscount(0);
    component.calculateFinalPrice();
    expect(component.price()).toBe(2000);
  });

  it('should calculate final price with 50% discount', async () => {
    await setupWithDiscount(50);
    component.calculateFinalPrice();
    expect(component.price()).toBe(1000);
  });

  it('should calculate final price with 100% discount', async () => {
    await setupWithDiscount(100);
    component.calculateFinalPrice();
    expect(component.price()).toBe(0);
  });
});
