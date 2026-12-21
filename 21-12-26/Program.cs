using ConsoleApp1;

class Program
{
    public static void Main()
    {
        //Employee emp = new Employee();
        //emp.Id = 123;
        //emp.Name = "Rohith";
        //emp.Department = "IT";
        //emp.Salary = "50000";
        //emp.DisplayDetails();


        //Calculator c = new Calculator();
        //Console.WriteLine("addition:"+c.Add(2, 3));
        //Console.WriteLine("subtraction:"+c.Subtract(10, 5));
        //Console.WriteLine("multiplication:"+c.Multiply(6, 7));
        //Console.WriteLine("Division:"+c.Divide(12, 4));


        Student s1=new Student();
        s1.StudentId = 1;
        s1.Name = "sid";
        s1.Marks1 = 90;
        s1.Marks2 = 90;
        s1.Marks3 = 60;

        Console.WriteLine("total:"+s1.CalculateTotal());
        Console.WriteLine("average:"+s1.CalculateAverage());
        s1.DisplayDetails();


        Student s2 = new Student();
        s2.StudentId = 2;
        s2.Name = "Ram";
        s2.Marks1 = 90;
        s2.Marks2 = 80;
        s2.Marks3 = 60;

        Console.WriteLine("total:" + s2.CalculateTotal());
        Console.WriteLine("average:" + s2.CalculateAverage());
        s2.DisplayDetails();


        Rectangle r1 = new Rectangle();
        Console.WriteLine(r1.CalculateArea(10,5));
        Console.WriteLine(r1.CalculatePerimeter(10, 5));

        Rectangle r2 = new Rectangle();
        Console.WriteLine(r2.CalculateArea(5, 5));
        Console.WriteLine(r2.CalculatePerimeter(5, 5));


        Vehicle v1 = new Vehicle();
        v1.RegistrationNumber = 1;
        v1.Brand = "RE";
        v1.Model = "bullet";
        v1.Speed = 100;

        Console.WriteLine(v1.Accelerate());
        Console.WriteLine(v1.Brake(20));
        v1.DisplayDetails();


        Vehicle v2 = new Vehicle();
        v2.RegistrationNumber = 1;
        v2.Brand = "triumph";
        v2.Model = "t4";
        v2.Speed = 80;

        Console.WriteLine(v2.Accelerate());
        Console.WriteLine(v2.Brake(60));
        v2.DisplayDetails();


        Book b1 = new Book();
        b1.BookId = 1;
        b1.Title = "c#";
        b1.Author = "thor";
        b1.IsAvailable = true;
        b1.BorrowBook();
        Console.WriteLine(b1.IsAvailable);
        b1.ReturnBook();
        Console.WriteLine(b1.IsAvailable);
        b1.DisplayDetails();


        HotelRoom hr = new HotelRoom();
        hr.RoomNumber = 101;
        hr.RoomType = "premium";
        hr.PricePerNight = 1000;
        hr.IsOccupied = false;

        hr.CheckIn();
        hr.CheckOut();
        hr.CalculateBill(2);
        hr.DisplayDetails();

    }
}

