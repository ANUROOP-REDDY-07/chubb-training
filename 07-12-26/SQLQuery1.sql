create database employeedb
go


use employeedb
go

create table Employees(
EmployeeID int primary key identity(1,1),
EmployeeName varchar(50) not null,
Department varchar(20) ,
Salary decimal(10,2),
City varchar(25),
JoiningDate date
);

insert into Employees(EmployeeName,Department,Salary,City,joiningDate) values ('rahul Sharma','IT',65000,'Hyderabad','2024-01-15')


INSERT INTO Employees
(EmployeeName, Department, Salary, City, JoiningDate)
VALUES
('Priya Reddy', 'HR', 45000, 'Bangalore', '2023-06-10'),
('Arjun Kumar', 'IT', 85000, 'Hyderabad', '2022-03-12'),
('Sneha Patel', 'Finance', 55000, 'Mumbai', '2024-02-20'),
('Vikram Singh', 'Sales', 40000, 'Delhi', '2025-01-10'),
('Neha Gupta', 'IT', 75000, 'Bangalore', '2023-07-15'),
('Amit Verma', 'Finance', 60000, 'Mumbai', '2022-11-25'),
('Sara Ahmed', 'HR', 48000, 'Hyderabad', '2024-08-12'),
('Rohit Das', 'Sales', 52000, 'Delhi', '2023-09-18'),
('Anjali Rao', 'IT', 95000, 'Hyderabad', '2021-05-22');


select * from Employees

select * from Employees where Department='Finance';

select * from Employees where Salary>50000;


select * from Employees where City='Bangalore' AND Department='IT';