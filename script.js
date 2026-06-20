const displayContainer = document.querySelector(".display-container")
let todoContent = []
let tasks = ""
const Add = document.getElementById("add")
const taskInput = document.getElementById("task-input")
Add.addEventListener("click",
    () => {
        tasks = taskInput.value
        console.log(tasks)
        addTasksToArray(tasks)
    }
)
function addTasksToArray(task){
    if(!tasks.trim()) return;
    displayContainer.innerHTML = ""

    todoContent.push(task)
    console.log(todoContent)
    const article = document.createElement('article')
    article.className = 'todo-item is-complete'
    displayContainer.appendChild(article)
    const input = document.createElement('input')
    input.id = 'task-1'
    input.type = 'checkbox'
    article.appendChild(input)
    const label = document.createElement('label')
    label.htmlFor = 'task-1'
    article.appendChild(label)
    const span = document.createElement('span')
    span.textContent = task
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
}