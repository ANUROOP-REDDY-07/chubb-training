
use joins;
go

select e.EmployeeName , d.DepartmentName from Employees e 
left join Departments d 
on e.DepartmentId=d.DepartmentId;


with EmployeeDetails as (
select e.EmployeeName,e.Salary,d.DepartmentName
from Employees e
inner join Departments d 
on e.DepartmentID=d.DepartmentID
)

select * from EmployeeDetails where DepartmentName='IT'


create procedure GetAllEmployees
as
begin
	select * from Employees;
end;

exec GetAllEmployees




create procedure GetAllEmployeesById
@DepartmentId int
as
begin
	select * from Employees where DepartmentID=@DepartmentId;
end;

exec GetAllEmployeesById 101;


create procedure EmployeesWithSalaryRange
 @Minsalary decimal(10,2),
 @Maxsalary decimal(10,2)
 as 
 begin 
   select EmployeeName,Salary from Employees
   where Salary between @Minsalary and @Maxsalary
end;
go

exec EmployeesWithSalaryRange 40000 ,80000;



create procedure EmployeesWithSalaryRange2
 @Minsalary decimal(10,2)=40000,
 @Maxsalary decimal(10,2)=75000
 as 
 begin 
   select EmployeeName,Salary from Employees
   where Salary between @Minsalary and @Maxsalary
end;
go

exec EmployeesWithSalaryRange2 60000,65000;




create database companyDb;
go

use companyDb;
go

create table Departments(
DepartmentId int primary key identity(1,1),
DepartmentName varchar(50) not null,
Manager varchar(100)
);

create table Employees(
EmployeeID int primary key identity(1,1),
EmployeeName varchar(50) not null,
Salary decimal(10,2),
DepartmentId int not null,
foreign key(DepartmentId) references Departments(DepartmentId)
);

CREATE TABLE Skills (
    SkillID INT PRIMARY KEY IDENTITY(1,1),
    SkillName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE EmployeeSkills (
    EmployeeID INT,
    SkillID INT,

    PRIMARY KEY (EmployeeID, SkillID),

    FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID),

    FOREIGN KEY (SkillID)
        REFERENCES Skills(SkillID)
);

CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    CustomerName VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    City VARCHAR(100) NOT NULL
);

INSERT INTO Customers (CustomerID, CustomerName, Email, City)
VALUES
    (1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
    (2, 'Meera', 'meera@example.com', 'Mumbai'),
    (3, 'David', 'david@example.com', 'Bangalore'),
    (4, 'Farhan', 'farhan@example.com', 'Delhi'),
    (5, 'Kavya', 'kavya@example.com', 'Chennai');



CREATE DATABASE ShoppingDB;
GO

USE ShoppingDB;
GO


CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    CustomerName VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    City VARCHAR(100) NOT NULL
);


CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT NOT NULL,
    OrderDate DATE NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_Orders_Customers FOREIGN KEY (CustomerID)
        REFERENCES Customers(CustomerID)
);


INSERT INTO Customers (CustomerID, CustomerName, Email, City)
VALUES
    (1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
    (2, 'Meera', 'meera@example.com', 'Mumbai'),
    (3, 'David', 'david@example.com', 'Bangalore'),
    (4, 'Farhan', 'farhan@example.com', 'Delhi'),
    (5, 'Kavya', 'kavya@example.com', 'Chennai');

INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount)
VALUES
    (101, 1, '2026-12-01', 15000.00),
    (102, 2, '2026-12-02', 8500.00),
    (103, 1, '2026-12-03', 22000.00),
    (104, 3, '2026-12-04', 4500.00),
    (105, 4, '2026-12-05', 12000.00),
    (106, 2, '2026-12-06', 7500.00);


SELECT * FROM Customers;
SELECT * FROM Orders;


UPDATE Customers
SET City = 'Hyderabad'
WHERE CustomerID = 2;

