namespace OrderManagement.Models;

public readonly record struct OrderTotals(
    decimal Subtotal,
    decimal DiscountAmount,
    decimal Total);
