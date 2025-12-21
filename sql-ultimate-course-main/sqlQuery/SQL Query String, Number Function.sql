------------------String Function----------------

------------------Lower Function----------------
select 
	first_name,
	CONCAT(first_name,' ',country) as name_country
from customers

------------------Upper Function----------------
select 
	first_name,
	upper(first_name) as upper_name
from customers

-------------------Trim Function----------------
select 
	first_name,
	len(first_name) as 'length ❌ trim',
	len(trim(first_name)) 'length with ✅ trim',
	trim(first_name) as trimName
from customers

-----------------Replace Function--------------
select
	first_name,
	country,
	replace(first_name,first_name,country) 'replaced first_name with country name'
from customers

-------------------Len Function----------------
select 
	first_name,
	len(first_name) as 'length of First Name'
from customers

-------------------Left Function----------------
select 
	first_name,
	left(trim(first_name),2) as 'first 2 characters from left'
from customers

-------------------Right Function----------------
select 
	first_name,
	right(trim(first_name),2) as 'first 2 characters from right'
from customers

-------------------Substring Function----------------
select 
	first_name,
	substring(trim(first_name),2,3) as 'Substring first 3 character of string first names after removing the first character'
from customers

select 
	first_name,
	substring(trim(first_name),2,len(trim(first_name))) as 'Substring of string'
from customers


------------------Number Function----------------
Select
3.516,
Round(3.516,2) as 'Round 2',
Round(3.516,1) as 'Round 1',
Round(3.516,0) as 'Round 0'

Select (-5) as sales,
abs(-5) as 'Sales as absoluteValue'