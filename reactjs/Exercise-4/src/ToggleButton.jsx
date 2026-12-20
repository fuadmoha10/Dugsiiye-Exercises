import React, { useState } from 'react'

function ToggleButton() {

    const [toggle, setToggle] = useState(true);

  return (
    <>
    <h2>The button is {toggle ? "ON" : "OFF"}</h2>

    <button onClick={()=> setToggle(!toggle) }>Turn {toggle ? "OFF" : "ON"}</button>

    </>
  )
}

export default ToggleButton