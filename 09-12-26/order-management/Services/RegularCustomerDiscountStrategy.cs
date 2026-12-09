namespace OrderManagement.Services;

public sealed class RegularCustomerDiscountStrategy : IDiscountStrategy
{
    public decimal DiscountPercentage => 0m;

    public decimal CalculateDiscount(decimal subtotal)
    {
        return decimal.Round(subtotal * (DiscountPercentage / 100m), 2, MidpointRounding.AwayFromZero);
    }
}
