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
function addTasksToArray(task){
    const cleanTask = task.trim()
    const errormessage = `The to-do "${cleanTask}" already exists`
    if(!cleanTask) {
        errorMessage.textContent = "Please enter a task"
        return;
    }

    if (todoContent.includes(cleanTask)){
        errorMessage.textContent = errormessage
        return
    }
    errorMessage.textContent = ""
    displayContainer.innerHTML = ""

    todoContent.push(cleanTask)
    console.log(todoContent)
    todoContent.forEach((element) => {
        const div = document.createElement('div')
        displayContainer.appendChild(div)
        const article = document.createElement('article')
        article.className = 'todo-item is-complete'
        div.appendChild(article)
        const input = document.createElement('input')
        input.id = 'task-1'
        input.type = 'checkbox'
        article.appendChild(input)
        const label = document.createElement('label')
        label.htmlFor = 'task-1'
        article.appendChild(label)
        const span = document.createElement('span')
        span.textContent = element
        label.appendChild(span)
        const small = document.createElement('small')
        small.textContent = 'not done'
        input.addEventListener('change',
            (e) => {
                small.textContent = ''
                if (e.target.checked) {
                    small.textContent = 'done'
                }
                else {
                    small.textContent = 'not done'
                }
            }
        )
        label.appendChild(small)
        const remove = document.createElement('button')
        remove.className = 'remove-itm'
        remove.textContent = 'remove'
        remove.addEventListener('click',
            () => {
                const index = todoContent.indexOf(`${element}`)

                if (index !== -1){
                    todoContent.splice(index, 1)
                }
                console.log(todoContent)
                div.innerHTML = ""
            }
        )
        article.appendChild(remove)
        })
}
