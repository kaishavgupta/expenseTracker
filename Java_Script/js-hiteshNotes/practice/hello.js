function loginUserMessage(username){ 
    if(!username){
        console.log("Please enter Username");
        return
    }

    return `${username} just loged in`
}

console.log(loginUserMessage());
