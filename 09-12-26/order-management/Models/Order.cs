namespace OrderManagement.Models;

public sealed class Order
{
    public int OrderID { get; init; }
    public string CustomerName { get; init; } = "";
    public CustomerType CustomerType { get; init; }
    public string ProductName { get; init; } = "";
    public int Quantity { get; init; }
    public decimal UnitPrice { get; init; }
    public OrderStatus Status { get; internal set; }
}
