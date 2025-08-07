//Imediately Invoked Function Expressions (IIFE)


// To remove global scope pollution to a local scope variable's function
(function chai(){
    console.log(`DB CONNECTED`);
});//(); ////; this particulare imediately invoked function has been invoked but it doesn't know where to end this context so as to deal it with we use ";" semicolon to end it


//named IIFE
(function alpha(){
    console.log(`Alpha DB CONNECTED`);
});//();


//unnamed IIFE
//arrow based iife
( ()=>{
    console.log(`Alpha Beta DB CONNECTED`);
});//();

//Parameterised IIFE
(gama= (name)=>{
    console.log(`${name}, DB CONNECTED`);
})("Kaishav");

gama("Shikhar")