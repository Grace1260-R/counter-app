import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const increaseCount = () => {
  setCount(count + 1)
}

const decreaseCount = () => {
  setCount(count - 1)
}

const resetCount = () => {
  setCount(0)
}
  return (
    <div className='container'>
      <h1>Counter App</h1>

      <p className='count'>{count}</p>

      <div className="buttons">
        <button onClick={decreaseCount}>-</button>
        <button onClick={increaseCount}>+</button>
      </div>

      <button onClick={resetCount}>Reset</button>
      
    </div>
  )
}

export default App