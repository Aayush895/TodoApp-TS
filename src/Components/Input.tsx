import { type Todo } from '../types/todo'

type InputProps = {
  todoList: Todo[]
  setTodoList: React.Dispatch<React.SetStateAction<Todo[]>>
  todo: Todo
  setTodo: React.Dispatch<React.SetStateAction<Todo>>
}

function Input({ todoList, setTodoList, todo, setTodo }: InputProps) {
  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    setTodo({ ...todo, todoText: e.target.value, id: Date.now() })
  }

  function handleAddTodo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTodoList([...todoList, todo])
    setTodo({ id: 0, todoText: '' })
  }

  return (
    <form onSubmit={handleAddTodo}>
      <input
        type="text"
        placeholder="Please add your todo for the day..."
        value={todo.todoText}
        onChange={handleInput}
      />
      <button>Add Todo</button>
    </form>
  )
}
export default Input
