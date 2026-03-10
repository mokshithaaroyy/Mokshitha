import {useState} from 'react'

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
    <div className="card">
      <button onClick={() => setCount(count + 1)}>
        Count is {count} 
      </button>
      <h1>This program is written by me "mokshitha"</h1>
      <p> This is a simple counter component</p>
      </div>.
    </>
  )
}

export default Counter;