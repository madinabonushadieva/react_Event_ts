import { useState } from 'react'

interface LoginData {
  email: string
  password: string
}

function LoginForm() {
  const [form, setForm] = useState<LoginData>({ email: '', password: '' })
  const [error, setError] = useState<string>('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!form.email.includes('@')) {
      setError("Email'da @ belgisi bo'lishi kerak")
      return
    }
    if (form.password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak")
      return
    }

    setError('')
    console.log(form)
  }

  return (
    <div className="card">
      <h3>3. Login Form</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="text"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Parol"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Kirish</button>
      </form>
    </div>
  )
}

export default LoginForm
