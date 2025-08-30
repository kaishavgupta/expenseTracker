//~Syntax write Promise()
/*
const promiseOne=new Promise(function(resolve,reject){
    //Do any async task
    //DB calls , cryptography, network

    setTimeout(function(){
        console.log('Async task is completed');
        resolve();
        
    })
})

promiseOne.then(function(){
    console.log("Promise consumed");
})
*/

//~another way to write Promise()
/*
new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    },1000)
}).then(function(){
    console.log("promise resolved");
})
*/


//~returning data from promise to then 
/*
const promiseThree= new Promise(function(resolve,reject){
    setTimeout(function(){
        let data={
            username:"kaishav",
            password:"123"
        }
        resolve(data)
    },1000)
}).then(function(user){
    console.log(user.username);
    console.log(user.password);
})
*/

//~returnig error to user , use of finally

/*
const promiseFour=new Promise((resolve,reject)=>{
     setTimeout(function(){

        let error =true
        if (!error){
        let data={
            username:"kaishav",
            password:"123"
        }
        resolve(data)
    }
    else{
        reject("SOMWTHING WENT WRONG")
    }
},1000)
})

promiseFour.then((user)=>{
    console.log(user);
    return user.username
}).then((username)=>{
    console.log(username);
}).catch((error)=>{
    console.log(error);
}).finally(()=>console.log("The promise is either reolved or rejected"))
*/


/*
const promiseFive=new Promise((resolve,reject)=>{
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function ConsumePromiseFive(){
    try{
        const response = await promiseFive  
        console.log(response);
    }
    catch(error){
        console.log(error);
    }
}

ConsumePromiseFive()
*/

/*
async function getAllusers(){
    try{
        const respone = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await respone.json()
        console.log(data);
    }
    
    catch(error){
        console.log("E:",error);
    }
    
}
getAllusers()
}
*/


fetch('https://jsonplaceholder.typicode.com/todos/1').then((response)=>{
    return response.json()
}).then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.log(error);
})
