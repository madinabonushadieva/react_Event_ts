import { useState } from 'react'

function LivePreview() {
  const [name, setName] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value)
  }

  return (
    <div className="card">
      <h3>1. Live Preview</h3>
      <input
        type="text"
        placeholder="Ismingiz"
        value={name}
        onChange={handleChange}
      />
      <p>{name.trim() === '' ? 'Ismingizni yozing' : `Salom, ${name}!`}</p>
    </div>
  )
}

export default LivePreview
