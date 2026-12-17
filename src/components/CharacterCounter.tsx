import { useState } from 'react'

const MAX_LENGTH = 200

function CharacterCounter() {
  const [text, setText] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    // 200 belgidan oshsa, ortiqcha qismi kesib tashlanadi (yozish to'xtaydi)
    setText(e.target.value.slice(0, MAX_LENGTH))
  }

  const limitReached = text.length >= MAX_LENGTH

  return (
    <div className="card">
      <h3>2. Character Counter</h3>
      <textarea
        placeholder="Matn yozing..."
        value={text}
        onChange={handleChange}
      />
      <span className={limitReached ? 'counter over' : 'counter'}>
        {text.length} / {MAX_LENGTH}
      </span>
    </div>
  )
}

export default CharacterCounter
