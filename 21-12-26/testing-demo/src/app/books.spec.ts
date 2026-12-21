import { TestBed } from '@angular/core/testing';
import { Books } from './books';

describe('Books', () => {
  let service: Books;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Books);
  });

  it('should return the initial number of available books', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should add 10 books to existing', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  it('should borrow 5 books if available', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should reject borrowing 60 books if insufficient stock', () => {
    service.borrowBooks(60);
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should borrow 10 books and return 5', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should return true if 20 books are available', () => {
    expect(service.isAvailable(20)).toBe(true);
  });

  it('should return false if 100 books are available', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  it('should reject adding a negative quantity', () => {
    service.addBooks(-10);
    expect(service.getAvailableBooks()).toBe(50);
  });
});
