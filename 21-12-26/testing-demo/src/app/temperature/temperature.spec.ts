import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let fixture: ComponentFixture<Temperature>;
  let component: Temperature;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have an initial temperature of 24', () => {
    expect(component.temperature()).toBe(24);
  });

  it('should increase temperature to 25 when increase() is called', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('should decrease temperature to 23 when decrease() is called', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('should reset temperature to 24 after increasing twice', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('should not increase temperature above 30', () => {
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);
  });

  it('should not decrease temperature below 16', () => {
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

  it('should display 25°C after clicking the Increase button', () => {
    getButtonByText('Increase').click();
    fixture.detectChanges();
    expect(getDisplayedText()).toContain('25°C');
  });

  it('should display 23°C after clicking the Decrease button', () => {
    getButtonByText('Decrease').click();
    fixture.detectChanges();
    expect(getDisplayedText()).toContain('23°C');
  });

  it('should display 24°C after clicking Reset following Increase', () => {
    getButtonByText('Increase').click();
    fixture.detectChanges();
    getButtonByText('Reset').click();
    fixture.detectChanges();
    expect(getDisplayedText()).toContain('24°C');
  });

  function getButtonByText(label: string): HTMLButtonElement {
    const buttons = fixture.debugElement.queryAll(By.css('button'));
    const match = buttons.find((btn) =>
      (btn.nativeElement as HTMLButtonElement).textContent?.trim().toLowerCase().includes(label.toLowerCase())
    );
    if (!match) {
      throw new Error(`Button containing "${label}" not found`);
    }
    return match.nativeElement as HTMLButtonElement;
  }

  function getDisplayedText(): string {
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }
});
