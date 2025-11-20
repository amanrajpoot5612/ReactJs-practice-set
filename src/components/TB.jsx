import React, { useState } from 'react'

const TB = () => {
    const [toggle, setToggle] = useState(false)

    function switchColor(){
        console.log("Color switched");
        setToggle(prevValue => !prevValue)
    }
  return (
    <div className={`toggle-container ${toggle ? 'light-theme' : 'dark-theme'}`}>
        <button className='toggle-button' onClick={switchColor}>
            {toggle ? "Dark" : "Light"}
        </button>
    </div>
  )
}

export default TB