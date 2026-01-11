import { useState } from 'react'
import type { Todo } from '../types/todo'

type ListProps = {
  todoList: Todo[]
  setTodoList: React.Dispatch<React.SetStateAction<Todo[]>>
}

function TodoList({ todoList, setTodoList }: ListProps) {
  const [isEditable, setisEditable] = useState<boolean>(false)
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null)
  const [editedText, setEditedText] = useState('')

  function handleEditTodo(selectedTodo: Todo) {
    setisEditable(true)
    setEditingTodoId(selectedTodo.id)
    setEditedText(selectedTodo.todoText)
  }

  function handleUpdateTodo(todoId: number) {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id == todoId ? { ...todo, todoText: editedText } : todo
      )
    )
    setEditingTodoId(null)
    setisEditable(false)
  }

  function handleDeleteTodo(todoId: number) {
    const filterTodoAfterDeletion = todoList.filter((todo) => todo.id != todoId)
    setTodoList([...filterTodoAfterDeletion])
  }

  return (
    <>
      {todoList &&
        todoList.length > 0 &&
        todoList.map((todo) => {
          return (
            <ul key={todo.id}>
              <li>{todo.todoText}</li>
              {isEditable && editingTodoId == todo.id ? (
                <>
                  <input
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                  />
                  <button onClick={() => handleUpdateTodo(todo.id)}>
                    Update Todo
                  </button>
                  <button onClick={() => setisEditable(false)}>
                    Cancel Update Todo
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEditTodo(todo)}>
                    Edit Todo
                  </button>
                  <button onClick={() => handleDeleteTodo(todo.id)}>
                    Delete Todo
                  </button>
                </>
              )}
            </ul>
          )
        })}
    </>
  )
}
export default TodoList
