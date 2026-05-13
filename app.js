const addTodoBtn = document.getElementById("addTodoBtn");
const inputTag = document.getElementById("todoInput");
const todoListUl = document.getElementById("todoList");
const remaining = document.getElementById("remaining-count");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterBtnAll = document.getElementById("filter-btn all");
const filterBtnActive = document.getElementById("filter-btn active");
const filterBtnCompleted = document.getElementById("filter-btn completed");

let todoText;  // This should be populated when the user clicks on Add button.
let todos = [];
let currentFilter = "all";
let todosString = localStorage.getItem("todos")
// If we have todos in the localStorage, we will read it.
if (todosString) {
    todos = JSON.parse(todosString);
    remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
}


const populateTodos = () => {
    let string = "";


    let filterTodos = todos;
    if (currentFilter === "active") {
        filterTodos = todos.filter(todo => !todo.isCompleted);
    } else if (currentFilter === "completed") {
        filterTodos = todos.filter(todo => todo.isCompleted);
    }



    for (const todo of filterTodos) {
        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>`
    }
    todoListUl.innerHTML = string


    // Add the checkbox logic to populate todos
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox");

    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed");
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as true.
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed");
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as false.
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })


    // Handle the clear completed button click
    clearCompletedBtn.addEventListener("click", () => {
        todos = todos.filter((todo) => todo.isCompleted == false)
        localStorage.setItem("todos", JSON.stringify(todos));
        populateTodos();
    })



    // Handle the delete buttons
    let deleteBtns = document.querySelectorAll(".delete-btn");

    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do You want to Delete this todo ?");
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id);
                })
                remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
                localStorage.setItem("todos", JSON.stringify(todos));
                populateTodos();
            }
        })
    })
}


addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value;
    // check if the length of todo is greater than 3
    if (todoText.trim().length < 4) {
        alert("You cannot add a todo that small!")
        return
    }
    inputTag.value = "";
    let todo = {
        id: "todos-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo);
    remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
    localStorage.setItem("todos", JSON.stringify(todos));
    populateTodos();
});


// Handle the all , active and completed button click
filterBtnAll.addEventListener("click", () => {
    filterBtnAll.classList.add("active");
    filterBtnActive.classList.remove("active");
    filterBtnCompleted.classList.remove("active");
    currentFilter = "all";
    remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
    populateTodos();
});

filterBtnActive.addEventListener("click", () => {
    filterBtnAll.classList.remove("active");
    filterBtnActive.classList.add("active");
    filterBtnCompleted.classList.remove("active");
    currentFilter = "active";
    remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
    populateTodos();
});

filterBtnCompleted.addEventListener("click", () => {
    filterBtnAll.classList.remove("active");
    filterBtnActive.classList.remove("active");
    filterBtnCompleted.classList.add("active");
    currentFilter = "completed";
    remaining.innerHTML = todos.filter((item)=>{return item.isCompleted!=true}).length;
    populateTodos();
});
populateTodos();



