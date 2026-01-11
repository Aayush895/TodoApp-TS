import { useState } from 'react'
import { type Todo } from '../types/todo'
import Input from './Input'
import TodoList from './TodoList'

function AddTodo() {
  const [todoList, setTodoList] = useState<Todo[]>([])
  const [todo, setTodo] = useState<Todo>({
    todoText: '',
    id: 0,
  })

  return (
    <>
      <Input
        todoList={todoList}
        setTodoList={setTodoList}
        todo={todo}
        setTodo={setTodo}
      />
      <TodoList todoList={todoList} setTodoList={setTodoList} />
    </>
  )
}
export default AddTodo
