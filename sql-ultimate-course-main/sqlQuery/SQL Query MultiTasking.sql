/*
Using SalesDB, Retrieve a list of all orders, along with
the related customer, product, and employee details.

For each order, display:
- Order ID

- Customer's name

- Product name
- Sales amount
- Product price
- Salesperson's name
*/
use SalesDB
select * from Sales.Customers
select * from Sales.Employees
select * from Sales.Products


select 
so.OrderID,
sc.FirstName as 'Customers First Name',
sc.LastName as 'Customers Last Name',
sp.Product,
sp.Price,
se.FirstName as 'SalesPerson First Name',
se.LastName as 'SalesPerson Last Name'
from 
	sales.orders as so
	left join sales.customers as sc on so.OrderID=sc.CustomerID
	left join sales.Products as sp on so.productID=sp.ProductID
	left join sales.Employees as se on so.SalesPersonID=se.EmployeeID