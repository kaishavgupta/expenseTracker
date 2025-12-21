select * from customers
select * from orders

-------------------Inner Join---------------------
select 
	id,
	first_name,
	order_id,
	order_date,
	sales,
	score 
from customers
inner join orders
on customers.id=orders.customer_id

---------------Left Join--------------------

/*Get all customers along with their orders ,
including those without order
*/
select * from customers
select * from orders

select * 
from customers as c
left join orders as o
on c.id=o.customer_id

------------------Right Join--------------------

Select 
	*
from customers as c
right join orders as o
on o.customer_id=c.id

select *
from orders as o
left join customers as c
on o.customer_id=c.id

---------------Full Join--------------------
 select *
 from customers as c
 full join orders as  o
 on c.id=o.customer_id

 ---------------left Anti Join--------------------
 
/*
Get all customers who have NEVER
placed any order.
*/
 select * from 
 customers as c
 left join orders as o
 on c.id=o.customer_id
 where o.customer_id is null --> checks join failure
 
/*Show me every customer from the 
 customers table who does not appear 
 in the orders table.*/
select * from 
 customers as c
 left join orders as o
 on c.id=o.customer_id
 where o.order_id is null


 ---------------Right Anti Join--------------------
 -- get all orders without matching customers
 select * from 
 customers as c 
 right join orders as o
 on c.id = o.customer_id
 where c.id is null

 select * from 
 orders as o
 left join customers as c
 on o.customer_id=c.id
 where c.id is null

 ---------------Full Anti Join---------------
 select *
 from customers as c
 full join orders as o
 on c.id=o.customer_id
 where o.order_id is null or c.id is null


 /*
 get all customers along with thier orders,
 but only for customers who have placed an 
 orders
 */
 select *
 from customers as c
 left join orders as o
 on c.id=o.customer_id
 where o.order_id is not null

 --------------Cross join--------------------
 select *
 from customers as c
 cross join orders as o