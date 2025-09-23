const input = document.querySelector("#input");
const list = document.querySelector("ol");
const allTodo = [];
function renderTodo(){
    input.value = "";
    list.innerHTML = "";
    for(let i = 0; i< allTodo.length;i++){
        list.innerHTML += `<li> ${allTodo[i]} 
        <button class="todoBtn" onclick="deleteTodo()"> Delete</button> 
         <button class="todoBtn" onclick="editTodo()"> Edit</button>`
        
    }
}
function addTodo(){
allTodo.push(input.value)
renderTodo();
}
function deleteTodo(index){
allTodo.splice(index,1);
renderTodo();
}

function editTodo(index){
    const edit = prompt("Edit Todo")
allTodo.splice(index, 1 , edit)
renderTodo();
}


