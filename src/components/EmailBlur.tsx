import { useState } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function EmailBlur() {
  const [email, setEmail] = useState<string>('')
  const [error, setError] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value)
    // Yozayotganda xato ko'rinmasin
    setError('')
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    const value = e.target.value
    if (!EMAIL_REGEX.test(value)) {
      setError("Email noto'g'ri kiritilgan")
    }
  }

  return (
    <div className="card">
      <h3>10. Blur Validation</h3>
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={handleChange}
        onBlur={handleBlur}
        style={{ borderColor: error ? '#dc2626' : undefined }}
      />
      {error && <p className="error">{error}</p>}
    </div>
  )
}

export default EmailBlur
