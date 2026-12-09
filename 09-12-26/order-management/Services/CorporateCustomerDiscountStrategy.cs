namespace OrderManagement.Services;

public sealed class CorporateCustomerDiscountStrategy : IDiscountStrategy
{
    public decimal DiscountPercentage => 15m;

    public decimal CalculateDiscount(decimal subtotal)
    {
        return decimal.Round(subtotal * (DiscountPercentage / 100m), 2, MidpointRounding.AwayFromZero);
    }
}
