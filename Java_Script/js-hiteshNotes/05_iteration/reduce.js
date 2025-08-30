const myNums=[1,2,3]

//Basic function
const sum=myNums.reduce(function(accumulator,currentValue){
    return accumulator+currentValue
},3)
// console.log(sum)


//Basic Arrow-function

const sumArrow=myNums.reduce((accumulator,currentValue)=>
    accumulator+currentValue,0
)
console.log(sumArrow);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const totCartValue=shoppingCart.reduce((acc,currentPrice)=>
    acc+currentPrice.price,0
)
console.log(totCartValue);
