import { useState } from 'react'

function PasswordFocus() {
  const [password, setPassword] = useState<string>('')
  const [focused, setFocused] = useState<boolean>(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value)
  }

  function handleFocusChange(e: React.FocusEvent<HTMLInputElement>) {
    setFocused(e.type === 'focus')
  }

  return (
    <div className="card">
      <h3>9. Highlight va Hint</h3>
      <input
        type="password"
        placeholder="Parol"
        value={password}
        onChange={handleChange}
        onFocus={handleFocusChange}
        onBlur={handleFocusChange}
        style={{ borderColor: focused ? '#2563eb' : undefined }}
      />
      {focused && <p className="hint">Kamida 6 ta belgi kiriting</p>}
    </div>
  )
}

export default PasswordFocus
