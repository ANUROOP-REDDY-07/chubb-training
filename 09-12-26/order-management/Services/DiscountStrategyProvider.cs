using OrderManagement.Models;

namespace OrderManagement.Services;

public static class DiscountStrategyProvider
{
    private static readonly IReadOnlyDictionary<CustomerType, IDiscountStrategy> Strategies =
        new Dictionary<CustomerType, IDiscountStrategy>
        {
            [CustomerType.Regular] = new RegularCustomerDiscountStrategy(),
            [CustomerType.Premium] = new PremiumCustomerDiscountStrategy(),
            [CustomerType.Corporate] = new CorporateCustomerDiscountStrategy()
        };

    public static IReadOnlyList<CustomerType> SupportedCustomerTypes =>
        Strategies.Keys.OrderBy(customerType => customerType).ToArray();

    public static bool TryGetStrategy(CustomerType customerType, out IDiscountStrategy? strategy)
    {
        return Strategies.TryGetValue(customerType, out strategy);
    }
}
