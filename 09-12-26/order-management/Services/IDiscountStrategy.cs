namespace OrderManagement.Services;

public interface IDiscountStrategy
{
    decimal DiscountPercentage { get; }
    decimal CalculateDiscount(decimal subtotal);
}
