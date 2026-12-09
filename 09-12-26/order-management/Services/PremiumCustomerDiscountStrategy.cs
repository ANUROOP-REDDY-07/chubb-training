namespace OrderManagement.Services;

public sealed class PremiumCustomerDiscountStrategy : IDiscountStrategy
{
    public decimal DiscountPercentage => 10m;

    public decimal CalculateDiscount(decimal subtotal)
    {
        return decimal.Round(subtotal * (DiscountPercentage / 100m), 2, MidpointRounding.AwayFromZero);
    }
}
