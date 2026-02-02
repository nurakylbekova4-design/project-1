import React, { useState } from 'react'


function About() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [active, setActive] = useState(false)
  const [color,setColor] = useState ("red")


  


  function change(event) {
    console.log(event);
    setName(event.target.value)
  }
  function sendColor(){
    setColor(name)
    setName("")

  }
  return (
    <div>
      About
      <h2>{count}</h2>
      <button className="btn click" onClick={() => setCount(count + 1)}>Click</button>
      <button className="btn decrement " onClick={() => setCount(count - 1)}>Decrement</button>
      <button className="btn reset" onClick={() => setCount(0)}>Reset</button>
      <hr />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button className='send' onClick={sendColor}>Send</button>
      <h2>{name}</h2>
      <button  className =' but open' onClick={()=>setActive(!active)}>{active ? "Close":"Open"}</button>
      {/* <button  className = 'but open' onClick={()=>setActive(false)}>Cloce</button> */}
       { active && <div className='box' style={{backgroundColor:color}}></div>}
    </div>
  )
}
export default About

