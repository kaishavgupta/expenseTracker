//for-in Loop

//? To iterate over object use for-in 
const myObj={
    game1:'NFS',
    game2:'Spiderman'
} 

for(const values in myObj){
    // console.log(`The item ${values} has value ${myObj[values]}`);//objects are ennumerable
}


//? To iterate over array use for-in 

const arr2=[1,2,3,4,5,6,7,8,9,10]

for(const key in arr2){
    // console.log(key);
}


//? To iterate over map use for-in 

const map1=new Map()
map1.set('IN', "India")
map1.set('US', "United States")
map1.set('FR', "France")
map1.set('UAE', "United Arab Emerits")

for(const value in map1){
    // console.log(value);
}


//saar what you know related to forof and forin

// /*(1)*/ objects are iterable by for-in not by for-of


// /*(2)*/ Arrays, for-in gives indices while for-of loop gives values using for-in on arrays is discouraged — it can include inherited properties and is slower.


// /*(3)*/ Maps are not iterable by for-in loop but not by for-of


/*

~Enumerating properties: Like checking the labels on drawers in a cabinet (names of properties).
for...in → walks through enumerable keys
?(Like Objects)

~Iterating: Like actually taking things out of the drawers one-by-one (values or entries).
for...of → walks through iterable values
?(Like Arrays, maps)
*/