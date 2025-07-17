function sayMyNam(){
    console.log("K");
    console.log("A");
    console.log("I");
    console.log("S");
    console.log("H");
    console.log("A");
    console.log("V");
}

//~ sayMyNam //it's a function reference
//~ sayMyNam() //it's execution of function


//@ function addTwoNumbers(number1, number2){
//      console.log(number1+number2);
// }


//~ addTwoNumbers() //NaN
//~ addTwoNumbers(5,6) //11

function addTwoNumbers(number1, number2){
    return number1 + number2
}

// console.log(typeof addTwoNumbers("4",3))


/*
//default Value here username ="Guest" , loginUserMessage() gets called it runs and gives output "as Guest just loged in" but don't goes to if 
@function loginUserMessage(username="Guest"){ 
    if(!username){
        console.log("Please enter Username");
        return
    }

    return `${username} just loged in`
}*/

// // loginUserMessage() gets called it runs and gives output "Please Enter Username" but don't goes to if 
function loginUserMessage(username){ 
    if(!username){
        console.log("Please Enter Username");
        return
    }

    return `${username} just loged in`
}
//@ console.log(loginUserMessage("Alpha"))
//~ console.log(loginUserMessage())



//~ here "..." is said rest operator here its used to pack all the pased value into a bundle 

/*
@1*/ function CalculatePrice1(item1) {
    return item1
}

//console.log("The price is ",CalculatePrice1(25,265,2842));  //!OP only 25 not 25, 265, 2842


/*
@2*/function CalculatePrice2(...items) {
    return items
}

//console.log("The price is ",CalculatePrice2(25,265,2842)); //!OP [25, 265, 2842] (in array)


/*
@3*/function CalculatePrice2(item1,item2,...items) {
    return items
}

// console.log("The price is ",CalculatePrice2(25,265,28,4,2,2940)); //!OP [ 28, 4, 2, 2940 ] (in array) , rest 25,265 is in item1,item2


const user={
    username:"kaishav",
    price:189
}

//~ OBJECT AS ARGUMENT PAASED TO A FUNCTION
function handleObject(anyObject){
    console.log(`User @${anyObject.username} with cartPrice ${anyObject.price}`);
    
}

/*
//You can pass an object
handleObject(user)
*/


/*
//You can pass direct object
handleObject({
    username:"alpha",
    price:139
})*/



//~ You can pass array 

const myArray=[1,2,3,4]
function returnArray(arr){
    return arr[2]
}
console.log(returnArray(myArray));
