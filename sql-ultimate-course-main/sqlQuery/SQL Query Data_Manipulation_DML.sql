-----------------------Data Manipulation Language CRUD------------------

-----------------------------------------------------------------------

-------------------------------INSERT----------------------------------

--Mannual
use MyDatabase
Insert into customers(id,first_name,country,score)
values
	(8,'Ram','India',null)

select * from customers

--Inserting table from another table 

select * from persons

--inserting one customers
insert into persons (id , person_name , birth_date,phone)
select 
	id,
	first_name,
	null,
	'undefined'
from customers

--inserting two customers
insert into customers(id, first_name, country,score)
values
	(9,'krishna','undefined',null),
	(10,'Shyam','undefined',null)

-----------------------------------------------------------------------

------------------------------UPDATE-----------------------------------

update persons 
set phone='+923450011085'
where id =1



--update customers country='uk', and score =0 for id=10
update customers
set 
	country='UK',
	score=0
where id=10


--update all customers score to 0
update customers
set score=0
select * from customers

-----------------------------------------------------------------------

------------------------------Delete-----------------------------------

Delete from customers
where id>5

Delete from persons

Truncate table persons
-----------------------------------------------------------------------