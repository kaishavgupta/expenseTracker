class User{
    constructor(username,email,password){
        this.username=username
        this.email=email
        this.password=password
    }

    encryptPassword(){
        return `${this.password}abc`
    }

    changeUsername(){
        return`${this.username.toUpperCase()}`
    }
}

const chai =new User("alpha","alpha@gmail.com",123)
console.log(chai.encryptPassword());
console.log(chai.changeUsername());


// Behind the Scene 

function user(username,email,password){
        this.username=username
        this.email=email
        this.password=password
}

user.prototype.encryptPassword =function(){
        return `${this.password}abc`
    }

user.prototype.changeUsername =function(){
        return`${this.username.toUpperCase()}`
}

let sabji = new user("alpha","alpha@gmail.com",123)

console.log("Behind the scene  "+sabji.changeUsername());
console.log("Behind the scene  "+sabji.encryptPassword());
