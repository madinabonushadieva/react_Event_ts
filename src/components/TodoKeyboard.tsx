import { useState } from 'react'

interface Todo {
  id: number
  title: string
}

function TodoKeyboard() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter') return

    const title = text.trim()
    if (title === '') return

    setTodos([...todos, { id: Date.now(), title }])
    setText('')
  }

  return (
    <div className="card">
      <h3>7. Enter bilan qo'shish</h3>
      <input
        type="text"
        placeholder="Vazifa yozing va Enter bosing"
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default TodoKeyboard
