using OrderManagement.Models;

namespace OrderManagement.Services;

public sealed class OrderService
{
    private readonly List<Order> _orders = new();
    private int _nextOrderId = 1;

    public IReadOnlyList<Order> Orders => _orders.AsReadOnly();

    public Order? FindOrder(int orderId)
    {
        return _orders.FirstOrDefault(order => order.OrderID == orderId);
    }

    public bool TryCreateOrder(
        string customerName,
        CustomerType customerType,
        string productName,
        int quantity,
        decimal unitPrice,
        out Order? order,
        out string message)
    {
        order = null;

        if (string.IsNullOrWhiteSpace(customerName))
        {
            message = "Customer name cannot be empty.";
            return false;
        }

        if (string.IsNullOrWhiteSpace(productName))
        {
            message = "Product name cannot be empty.";
            return false;
        }

        if (quantity < 1)
        {
            message = "Enter a whole number greater than zero.";
            return false;
        }

        if (unitPrice < 0)
        {
            message = "Enter a valid price that is zero or greater.";
            return false;
        }

        if (!DiscountStrategyProvider.TryGetStrategy(customerType, out _))
        {
            message = "Select a valid customer type.";
            return false;
        }

        if (!OrderPricingService.TryCalculateTotals(
                quantity,
                unitPrice,
                customerType,
                out _))
        {
            message = "The order total exceeds the supported range. The order was not created.";
            return false;
        }

        var orderId = _nextOrderId++;
        if (_orders.Any(existingOrder => existingOrder.OrderID == orderId))
        {
            message = $"Order ID {orderId} already exists. The order was not created.";
            return false;
        }

        order = new Order
        {
            OrderID = orderId,
            CustomerName = customerName.Trim(),
            CustomerType = customerType,
            ProductName = productName.Trim(),
            Quantity = quantity,
            UnitPrice = unitPrice,
            Status = OrderStatus.Active
        };
        _orders.Add(order);
        message = $"Order {order.OrderID} created successfully.";
        return true;
    }
}
