using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Examples
    {

    }

    class Rectangle
    {

        public int CalculateArea(int Length,int Width)
        {
            return Length * Width;
        }

        public int CalculatePerimeter(int Length, int Width) {
            return 2 * (Length + Width);

        }

    }



    class Student
    {
        public int StudentId { get; set; }
        public String Name { get; set; }
        public int Marks1 { get; set; }
        public int Marks2 { get; set; }
        public int Marks3 { get; set; }


        public int CalculateTotal()
        {
            return this.Marks1 + this.Marks2 + this.Marks3;
        }

        public int CalculateAverage()
        {
            return CalculateTotal() / 3;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"StudentId: {StudentId}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Marks1: {Marks1}");
            Console.WriteLine($"Marks2: {Marks2}");
            Console.WriteLine($"Marks3: {Marks3}");
        }
    }


    class Vehicle
    {
        public int RegistrationNumber { get; set; }
        public string Brand { get; set; }

        public string Model { get; set; }
        public int Speed { get; set; }

        public int Accelerate()
        {
            return this.Speed + 10;
        }

        public int Brake(int d)
        {
            if (this.Speed - d < 0)
            {
                return 0;
            }
            return this.Speed - d;
        }

        public void DisplayDetails()
        {
            Console.WriteLine("RegistrationNumber:"+this.RegistrationNumber);
            Console.WriteLine("Brand:" + this.Brand);
            Console.WriteLine("Model:"+this.Model);
            Console.WriteLine("Speed:" + this.Speed);
        }
    }

    class Book
    {
        public int BookId {  get; set; }
        public string Title { get; set; }
        public string Author { get; set; }
        public bool IsAvailable {  get; set; }

        public void BorrowBook()
        {
            this.IsAvailable = !this.IsAvailable;
        }

        public void ReturnBook()
        {
            if (!this.IsAvailable)
            {
                this.IsAvailable = !this.IsAvailable;
            }
        }

        public void DisplayDetails()
        {
            Console.WriteLine(BookId);
            Console.WriteLine(Title);
            Console.WriteLine(Author);
            Console.WriteLine(IsAvailable);
        }

    }

    public class HotelRoom
    {
        public int RoomNumber { get; set; }
        public string RoomType { get; set; }
        public int PricePerNight { get; set; }
        public bool IsOccupied{ get; set; }


        public void CheckIn()
        {
            if (!IsOccupied)
            {
                Console.WriteLine("Checked in");
                IsOccupied = !IsOccupied;
            }
            Console.WriteLine("Room is Full");
        }

        public void CheckOut()
        {
            if (IsOccupied)
            {
                IsOccupied = !IsOccupied;
            }
        }

        public void CalculateBill(int nights)
        {
            Console.WriteLine("totalBill:"+PricePerNight * nights);
        }

        public void DisplayDetails()
        {
            Console.WriteLine("RoomNumber:"+ RoomNumber);
            Console.WriteLine("RoomType:"+ RoomType);
            Console.WriteLine("PricePerNight:"+ PricePerNight);
            Console.WriteLine("IsOccupied"+ IsOccupied);
        }
    }
}
