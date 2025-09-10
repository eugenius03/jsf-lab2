const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const $list = $('#todo-list')
const $itemCountSpan = $('#item-count')
const $uncheckedCountSpan = $('#unchecked-count')

let totalCount = 0
let uncheckedCount = 0

function newTodo() {
  const todoText = prompt('Enter a new TODO:')
  if (!todoText) return

  const $li = $('li').addClass(classNames.TODO_ITEM)

  const $checkbox = $('<input>')
    .attr('type', 'checkbox')
    .addClass(classNames.TODO_CHECKBOX)
    .on('change', function () {
      if ($(this).is(':checked')) {
        uncheckedCount--
      } else {
        uncheckedCount++
      }
      updateCounts()
    })

  const $span = $('<span>')
    .addClass(classNames.TODO_TEXT)
    .text(todoText)

  const $deleteBtn = $('<button>')
    .addClass(classNames.TODO_DELETE)
    .text('Delete')
    .on('click', function () {
      $li.remove()
      totalCount--
      if (!$checkbox.is(':checked')) {
        uncheckedCount--
      }
      updateCounts()
    })

  $li.append($checkbox, $span, $deleteBtn)
  $list.append($li)

  totalCount++
  uncheckedCount++
  updateCounts()
}

function updateCounts() {
  $itemCountSpan.text(totalCount)
  $uncheckedCountSpan.text(uncheckedCount)
}
