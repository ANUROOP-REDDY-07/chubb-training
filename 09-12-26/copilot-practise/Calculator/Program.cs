using System.Globalization;

internal static class Program
{
    private static void Main()
    {
        Console.WriteLine("Simple Calculator");
        Console.WriteLine("Supported operations: +, -, *, /");

        while (true)
        {
            Console.Write("\nFirst number (or Q to quit): ");
            var firstInput = Console.ReadLine();
            if (firstInput is null || firstInput.Trim().Equals("q", StringComparison.OrdinalIgnoreCase))
            {
                break;
            }

            if (!TryParseNumber(firstInput, out var firstNumber))
            {
                Console.WriteLine("Please enter a valid finite number.");
                continue;
            }

            Console.Write("Operation: ");
            var operationInput = Console.ReadLine();
            if (operationInput is null || operationInput.Length != 1 ||
                !"+-*/".Contains(operationInput[0]))
            {
                Console.WriteLine("Please enter one of: +, -, *, /.");
                continue;
            }

            Console.Write("Second number: ");
            var secondInput = Console.ReadLine();
            if (secondInput is null || !TryParseNumber(secondInput, out var secondNumber))
            {
                Console.WriteLine("Please enter a valid finite number.");
                continue;
            }

            if (operationInput[0] == '/' && secondNumber == 0)
            {
                Console.WriteLine("Cannot divide by zero.");
                continue;
            }

            var result = operationInput[0] switch
            {
                '+' => firstNumber + secondNumber,
                '-' => firstNumber - secondNumber,
                '*' => firstNumber * secondNumber,
                '/' => firstNumber / secondNumber,
                _ => throw new InvalidOperationException("Unsupported operation.")
            };

            Console.WriteLine($"Result: {result}");
        }
    }

    private static bool TryParseNumber(string input, out double number)
    {
        return double.TryParse(
                   input,
                   NumberStyles.Float | NumberStyles.AllowThousands,
                   CultureInfo.CurrentCulture,
                   out number)
               && double.IsFinite(number);
    }
}
