const input = document.getElementById('ToDoInput')
const addBtn = document.getElementById('addItem')
const list = document.getElementById('itemList')
const btntext = document.getElementById('btntext')
const addItem = document.getElementById('addItem')
const container = document.getElementById('container')
const headText = document.getElementById('headText')



container.style.width = "600px"
container.style.margin = "0 auto"
container.style.length = "800px"
container.style.backgroundColor = "gray"
container.style.justifyItems = "center"

input.style.backgroundColor= "black"
input.style.display = "block"
input.style.width = "300px"
input.style.margin = "0 auto"
input.style.marginTop = "10px"
input.style.padding = "25px"
input.style.borderRadius = "50px"
input.style.border = "none"

addItem.style.backgroundColor= "orange"
addItem.style.display = "block"
addItem.style.width = "50px"
addItem.style.margin = "0 auto"
addItem.style.border = "none"
addItem.style.marginBottom = "10px"

addBtn.addEventListener('click', ()=>{
    const task = input.value.trim();
    if (task === "") {
        alert('please enter a task')
        return;
    }

    const newLi = document.createElement('li');
    newLi.innerHTML = `${task} <button class = "removeBtn">X</button>`;

    list.appendChild(newLi);
    input.value="";

});

list.addEventListener('click', ()=>{
    if (event.target.classList.contains("removeBtn")) {
        const listItem = event.target.parentElement;
        listItem.remove()
        alert ('item removed')
    }
})

