import LivePreview from './components/LivePreview'
import CharacterCounter from './components/CharacterCounter'
import LoginForm from './components/LoginForm'
import TodoForm from './components/TodoForm'
import Counter from './components/Counter'
import HoverCard from './components/HoverCard'
import TodoKeyboard from './components/TodoKeyboard'
import PhoneInput from './components/PhoneInput'
import PasswordFocus from './components/PasswordFocus'
import EmailBlur from './components/EmailBlur'

function App() {
  return (
    <div className="app">
      <h1>React + TypeScript: Event Tasks</h1>

      <h2 className="group-title group-change">Change Event</h2>
      <LivePreview />
      <CharacterCounter />

      <h2 className="group-title group-submit">Submit Event</h2>
      <LoginForm />
      <TodoForm />

      <h2 className="group-title group-mouse">Mouse Event</h2>
      <Counter />
      <HoverCard />

      <h2 className="group-title group-keyboard">Keyboard Event</h2>
      <TodoKeyboard />
      <PhoneInput />

      <h2 className="group-title group-focus">Focus Event</h2>
      <PasswordFocus />
      <EmailBlur />
    </div>
  )
}

export default App
