--------UNION--------------
select 
	FirstName,
	LastName
from sales.Customers
union 
select 
	firstName,
	lastName
from sales.Employees
---------UNION ALL----------
select 
	FirstName,
	LastName
from sales.Customers
union all
select 
	firstName,
	lastName
from sales.Employees

--------EXCEPT--------------
select 
	FirstName,
	LastName
from sales.Customers

select 
	FirstName,
	LastName
from sales.Employees


select 
	FirstName,
	LastName
from sales.Customers
except
select 
	FirstName,
	LastName
from sales.Employees

--------Intersect--------------
select
firstName, LastName
from sales.Employees
intersect
select 
firstname,lastname
from Sales.Customers

