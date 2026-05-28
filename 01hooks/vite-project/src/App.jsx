import React, { useState } from 'react'

const App = () => {
  const [Num, setNum] = useState(0)
  function increaseNum(){
    setNum(Num+1)
  }
  function decreaseNum(){
    setNum(Num-1)
  }
  return (
    <div>
      <h1>{Num}</h1>
      <div className="btn">
        <button onClick={increaseNum}>increase</button>
        <button onClick={decreaseNum}>decrease</button>
      </div>
    </div>
  )
}

export default App
