import { useState } from 'react'

interface Todo {
  id: number
  title: string
}

function TodoForm() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const title = text.trim()
    if (title === '') return

    setTodos([...todos, { id: Date.now(), title }])
    setText('')
  }

  return (
    <div className="card">
      <h3>4. Todo List</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Yangi vazifa"
          value={text}
          onChange={handleChange}
        />
        <button type="submit">Qo'shish</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default TodoForm
