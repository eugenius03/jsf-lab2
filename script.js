const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

let totalCount = 0
let uncheckedCount = 0

function newTodo() {
  const todoText = prompt('Enter a new TODO:')
  if (!todoText) return

  const li = document.createElement('li')
  li.className = classNames.TODO_ITEM

  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.className = classNames.TODO_CHECKBOX
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      uncheckedCount--
    } else {
      uncheckedCount++
    }
    updateCounts()
  })

  const span = document.createElement('span')
  span.className = classNames.TODO_TEXT
  span.innerText = todoText

  const deleteBtn = document.createElement('button')
  deleteBtn.className = classNames.TODO_DELETE
  deleteBtn.innerText = 'Delete'
  deleteBtn.addEventListener('click', () => {
    list.removeChild(li)
    totalCount--
    if (!checkbox.checked) {
      uncheckedCount--
    }
    updateCounts()
  })

  li.appendChild(checkbox)
  li.appendChild(span)
  li.appendChild(deleteBtn)
  list.appendChild(li)

  totalCount++
  uncheckedCount++
  updateCounts()
}

function updateCounts() {
  itemCountSpan.innerText = totalCount
  uncheckedCountSpan.innerText = uncheckedCount
}
