Select
	FirstName,
	LastName
from Sales.Customers

Union

select 
	Department,
	LastName
from sales.Employees
