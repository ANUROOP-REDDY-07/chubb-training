import math


def read_input(prompt):
    try:
        return input(prompt)
    except EOFError:
        print()
        return None


def parse_number(value):
    try:
        number = float(value)
    except ValueError:
        return None

    return number if math.isfinite(number) else None


def main():
    print("Simple Calculator")
    print("Supported operations: +, -, *, /")

    while True:
        first_input = read_input("\nFirst number (or Q to quit): ")
        if first_input is None or first_input.strip().lower() == "q":
            break

        first_number = parse_number(first_input)
        if first_number is None:
            print("Please enter a valid finite number.")
            continue

        operation = read_input("Operation: ")
        if operation is None:
            break
        if operation not in ("+", "-", "*", "/"):
            print("Please enter one of: +, -, *, /.")
            continue

        second_input = read_input("Second number: ")
        if second_input is None:
            break

        second_number = parse_number(second_input)
        if second_number is None:
            print("Please enter a valid finite number.")
            continue

        if operation == "/" and second_number == 0:
            print("Cannot divide by zero.")
            continue

        if operation == "+":
            result = first_number + second_number
        elif operation == "-":
            result = first_number - second_number
        elif operation == "*":
            result = first_number * second_number
        else:
            result = first_number / second_number

        if not math.isfinite(result):
            print("Result is outside the supported numeric range.")
            continue

        print(f"Result: {result}")


if __name__ == "__main__":
    main()
