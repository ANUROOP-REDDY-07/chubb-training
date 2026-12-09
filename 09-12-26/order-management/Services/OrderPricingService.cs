using OrderManagement.Models;

namespace OrderManagement.Services;

public static class OrderPricingService
{
    public static bool TryCalculateTotals(Order order, out OrderTotals totals)
    {
        return TryCalculateTotals(
            order.Quantity,
            order.UnitPrice,
            order.CustomerType,
            out totals);
    }

    public static bool TryCalculateTotals(
        int quantity,
        decimal unitPrice,
        CustomerType customerType,
        out OrderTotals totals)
    {
        if (quantity < 1
            || unitPrice < 0
            || !DiscountStrategyProvider.TryGetStrategy(customerType, out var strategy)
            || strategy is null)
        {
            totals = default;
            return false;
        }

        try
        {
            var subtotal = decimal.Round(quantity * unitPrice, 2, MidpointRounding.AwayFromZero);
            var discountAmount = strategy.CalculateDiscount(subtotal);
            totals = new OrderTotals(subtotal, discountAmount, subtotal - discountAmount);
            return true;
        }
        catch (OverflowException)
        {
            totals = default;
            return false;
        }
    }

    public static decimal GetDiscountPercentage(CustomerType customerType)
    {
        if (DiscountStrategyProvider.TryGetStrategy(customerType, out var strategy)
            && strategy is not null)
        {
            return strategy.DiscountPercentage;
        }

        throw new ArgumentOutOfRangeException(nameof(customerType), customerType, "Unsupported customer type.");
    }
}
