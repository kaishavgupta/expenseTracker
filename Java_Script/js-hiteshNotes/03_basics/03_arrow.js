

const user ={
    username :"kaishav",
    price:999,

    welcomemMessage:function(){
        console.log(`${this.username}, Welcome to PurePoure`)
        // console.log(this);
        
    }
}

//!Most Important
// user.welcomemMessage()
// user.username="Shikhar"
// user.welcomemMessage()

//* console.log(this);//? In node environment this is focused on current contest object which is empty therefore {} but when on browser it gives windows objects



//This in function

function chai(){
    let username="keshav"
    // console.log(this); //?This will print all the contest of objects inside it .
    // console.log(this.username);  // It will print undefined
    
}
chai()


//~ Arrow

const coffee = ()=>{
    let username="keshav" 
    // console.log(this.username);  // It will ALSO print undefined
}
coffee()


//~ Arrow function syntax
//const x= () =>{}

//explicit return (means return lgana padh rha hai)

//! Always remember when you use curly bracket { } you need to return or use return keyword to explicitly return while if you use Parenthesis () then you dont have to return , the return is automatically

const addTwo_Curly=(num1,num2)=>{
    return num1+num2
}
// console.log(addTwo_Curly(1,2))

const addTwo_parenthesis=(num1,num2)=>(
    num1+num2
)
// console.log(addTwo_parenthesis(1,2))



//Implecent return in Arrow function

const addOne=(num1,num2)=>num1*num2
// console.log(addOne(2,3))

//What if we want to return an object
/* 
const obj=()=>({username:"alpha"})
console.log(obj());
*/

