const a=20
let b=30
var c=40
// console.log(a);
// console.log(b);
// console.log(c);

// a=30
b=40
c=60

//! console.log(a); //TypeError: Assignment to constant variable.
// console.log(b);
// console.log(c);

//scope

let x=30
if(true){
    let x=20
    const y=30
    var z=40
    // console.log(x)
      
}

console.log(x)
// console.log(y)
// console.log(z)


//IIFEE