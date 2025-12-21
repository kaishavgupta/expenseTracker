---------------QUICK DATE FUNCTION--------------
select
OrderID,
OrderDate,
ShipDate,
CreationTime,
'2025-12-20' as 'Hard coded',
getdate() today,
Year(creationTime) as Year,
MONTH(creationTime) as Month,
Day(creationTime) as Day
from sales.orders

------------------DATEPART---------------------
select
OrderID,
OrderDate,
ShipDate,
CreationTime,
DATEPART(mm,creationTime) as dp_month,
DATEPART(dd,creationTime) as dp_day,
DATEPART(yy,creationTime) as dp_year,
DATEPART(ww,creationTime) as dp_weak,
DATEPART(qq,creationTime) as dp_Quarter
from sales.orders

------------------DATENAME---------------------
select
OrderID,
OrderDate,
ShipDate,
CreationTime,
DATENAME(mm,creationTime) as dn_month,
DATENAME(dd,creationTime) as dn_day,
DATENAME(yy,creationTime) as dn_year,
DATENAME(week,creationTime) as dn_weak,
DATENAME(qq,creationTime) as dn_Quarter
from sales.orders

-----------------DATETRUNC---------------------
select
OrderID,
OrderDate,
ShipDate,
CreationTime,
DATETRUNC(MINUTE,CreationTime) as dt_minute,
DATETRUNC(HOUR,CreationTime) as dt_hour,
DATETRUNC(dd,creationTime) as dt_day,
DATETRUNC(mm,creationTime) as dt_month,
DATETRUNC(yy,creationTime) as dt_year
from sales.orders

-----------------DATETRUNC---------------------
select
OrderID,
OrderDate,
ShipDate,
CreationTime,
eomonth(CreationTime) EndOfMonth,
eomonth('2020-02-20')
from sales.Orders

Select
orderId,
creationtime,
CAST(DATETRUNC(month,creationtime) as date) startofmonth
from Sales.Orders


-- Show all orders that were placed during the month of ferbuary
select
DATENAME(month,creationtime) as month, 
count(*) as NoOfOrders
from sales.Orders
where DATENAME(month,creationtime)='february'
group by DATENAME(month,creationtime)


-- Show CreationTime using the following format:
-- Day Wed Jan Q1 2025 12:34:56 PM

select 
	creationtime,
	'Day '+format(creationtime,'ddd MMM')+' Q'+DATENAME(qq,creationtime)+' '+FORMAT(CreationTime,'yyy hh:mm:ss tt')
from sales.Orders

select
	FORMAT(OrderDate,'MMM'),
	count(*)
from sales.Orders
group by FORMAT(OrderDate,'MMM')