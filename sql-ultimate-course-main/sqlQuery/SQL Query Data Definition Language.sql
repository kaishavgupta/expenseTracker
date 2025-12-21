--Data Definition Language

--create a table persons and have columns such as id , person name , birth date , phone
use MyDatabase
create table persons(
	id INT Not null,
	person_name varchar(50) not null,
	birth_date date,
	phone varchar(15) not null,
	constraint pk_persons primary key (id)
)
select * from persons

--Add a email column in persons table 
Alter table persons
Add email varchar(100) not null

Alter table persons
drop column phone

drop table persons