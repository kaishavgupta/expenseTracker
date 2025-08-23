
// RUN THIS CODE ON BROWSER

output:- <h1 id=​"title" class=​"heading">​Dom Learning and Practicing​</h1>​

document.getElementById('title').id
output:-'title'

document.getElementById('title').class
output:-undefined

document.getElementById('title').className
output:-'heading'

document.getElementById('title').getAttribute()
document.getElementById('title').setAttribute('class','test heading')

const title = document.getElementById("title")
console.log(title);

title.style.backgroundColor='green'
title.style.padding='24px'
title.style.borderRadius='12px'

title.textContent
title.innerHTML
title.innerText


// These are special ways to select any query using querySelector

document.querySelector('h2') //element selector (it will select out of top element)
document.querySelector('#title') //id selector
document.querySelector('.heading') //class selector
document.querySelector('input[type="password"]') //



const lis=document.querySelectorAll('li')
let i=0
lis.forEach((l)=>{
    if(i%2==0){
    l.style.color='green'
    }
i++
})

const templist =document.querySelectorAll('li')// from here we get NodeList
templist[0].style.color='green'

const myh1 =document.querySelectorAll('h1')
myh1[0].style.color='green'

//if we want to use map , filter functionality then we have to convert Nodelist into array

const listItem=document.getElementsByClassName("list-item")//from here we get HTMLCollection , to use map , filter functionality then we have to convert Nodelist into array using Array.from

const ar=Array.from(listItem)

ar.forEach(function(li){
    li.style.backgroundColor='green'
    li.style.color='yellow'
    li.style.padding='100px'
})


/*Always remember HTML Collections and NodeCollections are array like properties but not actually an array */