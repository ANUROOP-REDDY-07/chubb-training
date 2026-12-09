using System.Globalization;
using OrderManagement.Models;
using OrderManagement.Services;

internal static class Program
{
    private static void Main()
    {
        var orderService = new OrderService();
        var menuOptions = new List<MenuOption>
        {
            new("1", "Create order", () => CreateOrder(orderService)),
            new("2", "Display all orders", () =>
            {
                DisplayOrders(orderService);
                return true;
            }),
            new("3", "Search order by ID", () => RunWithOrderId(id => SearchOrder(orderService, id))),
            new("4", "Cancel order", () => RunWithOrderId(id => CancelOrder(orderService, id))),
            new("5", "Update order status", () => RunWithOrderId(id => UpdateOrderStatus(orderService, id)))
        };

        while (true)
        {
            Console.WriteLine("\nOrder Management");
            foreach (var option in menuOptions)
            {
                Console.WriteLine($"{option.Key}. {option.Label}");
            }
            Console.WriteLine("0. Exit");
            Console.Write("Select an option: ");

            var choice = Console.ReadLine();
            if (choice is null || choice == "0")
            {
                return;
            }

            var selectedOption = menuOptions.FirstOrDefault(option => option.Key == choice);
            if (selectedOption is null)
            {
                Console.WriteLine("Please select a valid option.");
                continue;
            }

            if (!selectedOption.Execute())
            {
                return;
            }
        }
    }

    private static bool CreateOrder(OrderService orderService)
    {
        Console.WriteLine("\nCreate Order");
        var customerName = ReadRequiredText("Customer name: ");
        if (customerName is null)
        {
            return false;
        }

        var customerType = ReadCustomerType();
        if (customerType is null)
        {
            return false;
        }

        var productName = ReadRequiredText("Product name: ");
        if (productName is null)
        {
            return false;
        }

        var quantity = ReadQuantity();
        if (quantity is null)
        {
            return false;
        }

        var unitPrice = ReadUnitPrice();
        if (unitPrice is null)
        {
            return false;
        }

        orderService.TryCreateOrder(
            customerName,
            customerType.Value,
            productName,
            quantity.Value,
            unitPrice.Value,
            out _,
            out var message);
        Console.WriteLine(message);
        return true;
    }

    private static void DisplayOrders(OrderService orderService)
    {
        var orders = orderService.Orders;
        if (orders.Count == 0)
        {
            Console.WriteLine("No orders found.");
            return;
        }

        foreach (var order in orders)
        {
            DisplayOrder(order);
        }
    }

    private static void SearchOrder(OrderService orderService, int orderId)
    {
        var order = orderService.FindOrder(orderId);
        if (order is null)
        {
            Console.WriteLine($"Order {orderId} was not found.");
            return;
        }

        DisplayOrder(order);
    }

    private static void CancelOrder(OrderService orderService, int orderId)
    {
        var order = orderService.FindOrder(orderId);
        if (order is null)
        {
            Console.WriteLine($"Order {orderId} was not found.");
            return;
        }

        OrderStatusService.TryCancelOrder(order, out var message);
        Console.WriteLine(message);
    }

    private static void UpdateOrderStatus(OrderService orderService, int orderId)
    {
        var order = orderService.FindOrder(orderId);
        if (order is null)
        {
            Console.WriteLine($"Order {orderId} was not found.");
            return;
        }

        var availableStatuses = OrderStatusService.GetAvailableStatuses(order.Status);
        if (availableStatuses.Count == 0)
        {
            Console.WriteLine($"Order {orderId} has no further status updates available.");
            return;
        }

        Console.WriteLine("Available statuses:");
        for (var index = 0; index < availableStatuses.Count; index++)
        {
            Console.WriteLine($"{index + 1}. {availableStatuses[index]}");
        }

        Console.Write("Select the new status: ");
        var choice = Console.ReadLine();
        if (choice is null)
        {
            return;
        }

        if (!int.TryParse(choice, out var statusIndex)
            || statusIndex < 1
            || statusIndex > availableStatuses.Count)
        {
            Console.WriteLine("Please select a valid status.");
            return;
        }

        OrderStatusService.TryUpdateStatus(
            order,
            availableStatuses[statusIndex - 1],
            out var message);
        Console.WriteLine(message);
    }

    private static void DisplayOrder(Order order)
    {
        if (!OrderPricingService.TryCalculateTotals(order, out var totals))
        {
            Console.WriteLine($"Order {order.OrderID} totals exceed the supported range.");
            return;
        }

        Console.WriteLine(
            $"Order ID: {order.OrderID} | Customer: {order.CustomerName} ({order.CustomerType}) | " +
            $"Product: {order.ProductName} | Quantity: {order.Quantity} | " +
            $"Unit Price: {order.UnitPrice.ToString("C2", CultureInfo.CurrentCulture)} | " +
            $"Subtotal: {totals.Subtotal.ToString("C2", CultureInfo.CurrentCulture)} | " +
            $"Discount: {OrderPricingService.GetDiscountPercentage(order.CustomerType):0.##}% " +
            $"({totals.DiscountAmount.ToString("C2", CultureInfo.CurrentCulture)}) | " +
            $"Total: {totals.Total.ToString("C2", CultureInfo.CurrentCulture)} | " +
            $"Status: {order.Status}");
    }

    private static bool RunWithOrderId(Action<int> action)
    {
        var orderId = ReadOrderId();
        if (orderId is null)
        {
            return false;
        }

        action(orderId.Value);
        return true;
    }

    private static string? ReadRequiredText(string prompt)
    {
        while (true)
        {
            Console.Write(prompt);
            var value = Console.ReadLine();
            if (value is null)
            {
                return null;
            }

            value = value.Trim();
            if (value.Length > 0)
            {
                return value;
            }

            Console.WriteLine("This value cannot be empty.");
        }
    }

    private static int? ReadQuantity()
    {
        while (true)
        {
            Console.Write("Quantity: ");
            var input = Console.ReadLine();
            if (input is null)
            {
                return null;
            }

            if (int.TryParse(input, out var quantity) && quantity > 0)
            {
                return quantity;
            }

            Console.WriteLine("Enter a whole number greater than zero.");
        }
    }

    private static decimal? ReadUnitPrice()
    {
        while (true)
        {
            Console.Write("Unit price: ");
            var input = Console.ReadLine();
            if (input is null)
            {
                return null;
            }

            if (decimal.TryParse(
                    input,
                    NumberStyles.Number,
                    CultureInfo.CurrentCulture,
                    out var unitPrice)
                && unitPrice >= 0)
            {
                return unitPrice;
            }

            Console.WriteLine("Enter a valid price that is zero or greater.");
        }
    }

    private static CustomerType? ReadCustomerType()
    {
        var customerTypes = DiscountStrategyProvider.SupportedCustomerTypes;
        while (true)
        {
            Console.WriteLine("Customer types:");
            for (var index = 0; index < customerTypes.Count; index++)
            {
                var customerType = customerTypes[index];
                var discountPercent = OrderPricingService.GetDiscountPercentage(customerType);
                Console.WriteLine($"{index + 1}. {customerType} ({discountPercent:0.##}% discount)");
            }

            Console.Write("Select customer type: ");
            var input = Console.ReadLine();
            if (input is null)
            {
                return null;
            }

            if (int.TryParse(input, out var typeIndex)
                && typeIndex >= 1
                && typeIndex <= customerTypes.Count)
            {
                return customerTypes[typeIndex - 1];
            }

            Console.WriteLine("Please select a valid customer type.");
        }
    }

    private static int? ReadOrderId()
    {
        while (true)
        {
            Console.Write("Order ID: ");
            var input = Console.ReadLine();
            if (input is null)
            {
                return null;
            }

            if (int.TryParse(input, out var orderId) && orderId > 0)
            {
                return orderId;
            }

            Console.WriteLine("Enter a valid order ID greater than zero.");
        }
    }

    private sealed record MenuOption(string Key, string Label, Func<bool> Execute);
}
