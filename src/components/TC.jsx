import React, { useState } from 'react'

const TC = () => {
    const [text, setText] = useState("");
  return (
    <div className='controlled-input-container'>
        <input type="text" placeholder='Input field' value={text} onChange={e => setText(e.target.value)} />
        <hr />
        <h2>{text}</h2>
    </div>
  )
}

export default TC