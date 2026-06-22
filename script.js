const displayContainer = document.querySelector(".display-container")
let todoContent = []
let tasks = ""
const Add = document.getElementById("add")
const taskInput = document.getElementById("task-input")
const errorMessage = document.getElementById("error-message")
const themeStatus = document.getElementById("theme-status")

document.body.addEventListener("dblclick",
    () => {
        document.body.classList.toggle("dark-mode")
        const isDarkMode = document.body.classList.contains("dark-mode")
        themeStatus.textContent = isDarkMode ? "Dark mode on" : "Double-click for dark mode"
    }
)

Add.addEventListener("click",
    () => {
        tasks = taskInput.value
        console.log(tasks)
        addTasksToArray(tasks)
    }
)
async function addTasksToArray(task){
    const cleanTask = {
        task : task.trim() ,
        isImportant : null ,
        isDone: false
        }
    const errormessage = `The to-do "${cleanTask.task}" already exists`
    if(!cleanTask.task) {
        errorMessage.textContent = "Please enter a task"
        return;
    }

    if (todoContent.some(item => item.task === cleanTask.task)){
        errorMessage.textContent = errormessage
        return
    }
    errorMessage.textContent = ""

    todoContent.push(cleanTask)
    console.log(todoContent)
    await editHTML(todoContent)
}
function editHTML(array){
    displayContainer.innerHTML = ""
    array.forEach((element) => {
        const div = document.createElement('div')
        displayContainer.appendChild(div)
        const article = document.createElement('article')
        article.className = 'todo-item is-complete'
        div.appendChild(article)
        const input = document.createElement('input')
        input.id = 'task-1'
        input.type = 'checkbox'
        input.checked = element.isDone === true;
        article.appendChild(input)
        const label = document.createElement('label')
        label.htmlFor = 'task-1'
        article.appendChild(label)
        const span = document.createElement('span')
        span.textContent = element.task
        label.appendChild(span)
        const small = document.createElement('small')
        small.textContent = element.isDone ? 'done' : 'not done';
        input.addEventListener('change',
            (e) => {
                small.textContent = ''
                if (e.target.checked) {
                    small.textContent = 'done'
                    element.isDone = true
                    console.log(element.isDone)
                }
                else {
                    small.textContent = 'not done'
                    element.isDone = false
                    console.log(element.isDone)
                }
            }
        )
        label.appendChild(small)
        const remove = document.createElement('button')
        remove.className = 'remove-itm'
        remove.textContent = 'remove'
        remove.addEventListener('click',
            () => {
                const index = todoContent.indexOf(element)

                if (index !== -1){
                    array.splice(index, 1)
                }
                console.log(todoContent)
                div.innerHTML = ""
            }
        )
        article.appendChild(remove)
        const important = document.createElement('button')
        important.className = 'important-itm'
        important.textContent = 'important'
        important.addEventListener('click',
            () => {
                element.isImportant = true
                console.log(element.isImportant)
            }
        )
        article.appendChild(important)
        const notimportant = document.createElement('button')
        notimportant.className = 'notmportant-itm'
        notimportant.textContent = 'not important'
        notimportant.addEventListener('click',
            () => {
                element.isImportant = false
                console.log(element.isImportant)
            }
        )
        article.appendChild(notimportant)
        })
}
Categorize()
function Categorize(){
    const catimportant = document.getElementById('important')
    catimportant.addEventListener('click', 
        () => {
            const importantarr =  todoContent.filter(
                    item => item.isImportant === true
                );
            displayContainer.innerHTML = ''
            editHTML(importantarr)
        }
    )
    const catnotimportant = document.getElementById('not-important')
    catnotimportant.addEventListener('click', 
        () => {
            const importantarr =  todoContent.filter(
                    item => item.isImportant === false
                );
            displayContainer.innerHTML = ''
            editHTML(importantarr)
        }
    )
    const catdone = document.getElementById('done')
    catdone.addEventListener('click', 
        () => {
            const importantarr =  todoContent.filter(
                    item => item.isDone === true
                );
            displayContainer.innerHTML = ''
            editHTML(importantarr)
        }
    )
    const catnotdone = document.getElementById('not-done')
    catnotdone.addEventListener('click', 
        () => {
            const importantarr =  todoContent.filter(
                    item => item.isDone === false
                );
            displayContainer.innerHTML = ''
            editHTML(importantarr)
        }
    )
}
