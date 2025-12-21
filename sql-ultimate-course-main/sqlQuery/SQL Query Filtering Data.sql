--Filtering Data

--------------------------------------------------
---------------Logical Operator-------------------
--------------------------------------------------
--AND--
/*
Retrieve all customers who are from usa and score>500
*/
select * from customers
where country='usa' and score>500

--OR--
/*
Retrieve all customers either from usa or score >500
*/
select * from customers
where country='usa' or score>500

--NOT--
/*
Retrieve all customers with a score not less than 500
*/

select 
*
from customers
where not score <500


select 
*
from customers
where score >=500


select *
from customers
where score between 100 and 500

--------------------------------------------------
---------------Membership Operator-------------------
--------------------------------------------------

--IN---
/*
Better for when multiple values to check like person
lives either in India , USA , Canada, Germany
*/
select * 
from customers
where country ='Germany' or country ='usa'

select * 
from customers
where country in ('Germany' ,'usa')

--Find all customers whose first name contains 'r'
select * 
from customers
where first_name like '%R%'

/*
Find all customers whose first name has 'r' in 
3rd position*/
select * 
from customers
where first_name like '__r%'