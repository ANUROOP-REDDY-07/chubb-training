import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DayPick } from './day-pick';

describe('DayPick', () => {
  let component: DayPick;
  let fixture: ComponentFixture<DayPick>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayPick],
    }).compileComponents();

    fixture = TestBed.createComponent(DayPick);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
