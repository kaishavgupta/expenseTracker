let form = document.querySelector('.addTodo');
let deleteTodo=document.querySelector('.deleteTodo');


let localVal=[]
let getTodoFromLocal=()=>{
    return JSON.parse(localStorage.getItem("todo"))
}

//Refresh-easy
let reloadPage=()=>{
    
    let array=getTodoFromLocal()||[]
    array.forEach(element => {
        let div=document.createElement('div');
    div.innerHTML=`<div class="item">
                <span>${element}</span>
                <button>Delete</button>
            </div>`    
    document.querySelector('.todo-item').appendChild(div); 
    });
}


reloadPage()

//Add item
form.addEventListener('click',function(e){
    e.preventDefault();
    let value=document.querySelector(".text").value;

    localVal=getTodoFromLocal() || [];

    localVal.push(value);
    let localSet=[...new Set(localVal)]
    let storage = JSON.stringify(localSet)
    
    localStorage.setItem("todo",storage)
    
    

    let div=document.createElement('div');
    div.innerHTML=`<div class="item">
                <span>${value}</span>
                <button>Delete</button>
            </div>`    
    document.querySelector('.todo-item').appendChild(div);
})


//Deletepage
document.querySelector('.todo-item').addEventListener('click',(e)=>{
    e.preventDefault()
    let element = e.target

    
    if(e.target.tagName=='BUTTON')
    {
        let deleteLocal=JSON.parse(localStorage.getItem("todo"));
       
        console.log(deleteLocal);
        
        let valDel=e.target.previousElementSibling.innerText
    
        
        
        deleteLocal=deleteLocal.filter((val)=>{
            return val !== valDel;
        })
        
        
        localStorage.setItem('todo',JSON.stringify(deleteLocal))
        

        // deleteLocal.remove()

        
        e.target.parentNode.remove()
    }
    
})