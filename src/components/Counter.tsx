import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState<number>(0)

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    const action = e.currentTarget.name

    if (action === 'increase') {
      setCount(count + 1)
    } else if (action === 'decrease') {
      setCount(Math.max(0, count - 1))
    } else if (action === 'reset') {
      setCount(0)
    }
  }

  return (
    <div className="card">
      <h3>5. Counter</h3>
      <div className="count-value">{count}</div>
      <button name="increase" onClick={handleClick}>
        +
      </button>
      <button name="decrease" onClick={handleClick}>
        -
      </button>
      <button name="reset" onClick={handleClick}>
        Reset
      </button>
    </div>
  )
}

export default Counter
