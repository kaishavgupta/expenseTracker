USE MyDatabase -- For selecting database
/*
Select * from customers  --it gives all columns 

Select order_id, order_date, sales --it gives only particular columns from table
From orders
*/

/*	Select * from customers where country='Germany'	*/
/*Select 
	first_name,
	country
from customers
where score !=0*/

Select 
	first_name,
	country
from customers
where country='germany'


