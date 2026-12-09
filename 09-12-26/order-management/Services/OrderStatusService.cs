using OrderManagement.Models;

namespace OrderManagement.Services;

public static class OrderStatusService
{
    private static readonly IReadOnlyDictionary<OrderStatus, OrderStatus[]> AllowedTransitions =
        new Dictionary<OrderStatus, OrderStatus[]>
        {
            [OrderStatus.Active] = [OrderStatus.Processing, OrderStatus.Cancelled],
            [OrderStatus.Processing] = [OrderStatus.Shipped, OrderStatus.Cancelled],
            [OrderStatus.Shipped] = [OrderStatus.Delivered]
        };

    public static IReadOnlyList<OrderStatus> GetAvailableStatuses(OrderStatus currentStatus)
    {
        if (!AllowedTransitions.TryGetValue(currentStatus, out var transitions))
        {
            return Array.Empty<OrderStatus>();
        }

        return transitions
            .Where(status => status != OrderStatus.Cancelled)
            .ToArray();
    }

    public static bool TryCancelOrder(Order order, out string message)
    {
        if (order.Status == OrderStatus.Cancelled)
        {
            message = $"Order {order.OrderID} is already cancelled.";
            return false;
        }

        if (!IsAllowedTransition(order.Status, OrderStatus.Cancelled))
        {
            message = $"Order {order.OrderID} cannot be cancelled after it has shipped.";
            return false;
        }

        order.Status = OrderStatus.Cancelled;
        message = $"Order {order.OrderID} cancelled successfully.";
        return true;
    }

    public static bool TryUpdateStatus(
        Order order,
        OrderStatus newStatus,
        out string message)
    {
        if (order.Status == newStatus)
        {
            message = $"Order {order.OrderID} is already {newStatus}.";
            return false;
        }

        if (!IsAllowedTransition(order.Status, newStatus))
        {
            message = $"Order cannot move from {order.Status} to {newStatus}.";
            return false;
        }

        order.Status = newStatus;
        message = $"Order {order.OrderID} status updated to {order.Status}.";
        return true;
    }

    private static bool IsAllowedTransition(OrderStatus currentStatus, OrderStatus newStatus)
    {
        return AllowedTransitions.TryGetValue(currentStatus, out var transitions)
               && transitions.Contains(newStatus);
    }
}
