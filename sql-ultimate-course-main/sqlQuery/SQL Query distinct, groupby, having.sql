/*Select * 
from customers
order by country asc ,score ASC

select
	country,
	sum(score)
from customers
group  by country

select
	first_name
	country,
	sum(score)
from customers
group  by country,first_name

select
	country,
	count(id),
	sum(score)
from customers
group  by country*/

Select * 
from customers
order by country asc ,score ASC


/*select 
	country,
	avg(score)
from customers
where score!=0
group by country
having avg(score)>500*/

Select 
	country,
	avg(score)
From customers
Group By country
Having avg(score)>500

Select Distinct 
	country,avg(score)
from customers
where score!=0
group by country

Select Distinct top 2
	country,avg(score)
from customers
where score!=0
group by country


-- Select 'buisness' as buisness
Select * from customers
where country='Germany'

 Select 'buisness' as buisness