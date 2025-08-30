//for of

// [{},{},{}]


const arr=[1,2,3,4,5]

for (const element of arr) {
    console.log(element);
}


const greetings="Hello world!"
for(const greet of greetings){
    // console.log(`Each char is ${greet}`);
}

//Maps

const map=new Map()
map.set('IN', "India")
map.set('US', "United States")
map.set('FR', "France")
map.set('UAE', "United Arab Emerits")

for (const [keys,values] of map) {
    //~ console.log(`${keys}---${values}`);  //Maps can be iterable
}

const myObj={
    game1:'NFS',
    game2:'Spiderman'
}

/*for(const[keys,values,alpha] of myObj){
    //~ console.log(keys,':-',values,':-',alpha); //Object can't be iterable
}*/



