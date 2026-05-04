const input = document.getElementById("text")
const sec = document.querySelector(".inputElement")

let localTodoList=[];

const addTodoList = ()=>{


const listValue = text.value.trim();

localTodoList.push(listValue);
console.log(localTodoList);




    console.log("testing");
    const divElement= document.createElement("div");
    divElement.classList.add("main_todo_div");
    divElement.innerHTML= `<li>${text.value}</li>  <button class="deleteBtn">Delete</button>`;
    sec.append(divElement);
}

document.getElementById("btn").addEventListener("click",(e)=>{
    addTodoList()
})


