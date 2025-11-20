import React, { useState } from 'react'

const TA = () => {
    const [value, setValue] = useState(1)

    function resetValue() {
        console.log("Reset button called");
        setValue(0);
    }

    function incrementValue() {
        console.log("Increment button called");
        setValue(value+ 1)
    }
    
    function decrementValue(){
        console.log("Decrement button called");
        setValue((prevValue) => prevValue-1)
        // setValue((prevValue) => prevValue-1)
        if(value == 0 || value < 0){
            setValue(prevValue => 0)
        }
    }

    function stopNegative(){
        
    }

  return (
    <div className='counter-app'>
        <div className="counter">
            <button onClick={incrementValue}>
                Increment (+)
            </button>
            <h2>
                {value}
            </h2>
            <button onClick={decrementValue}>
                {`Decrement (-)`}
            </button>
        </div>
        <div className="reset">
            <button onClick={resetValue}>Reset</button>
        </div>
    </div>
  )
}

export default TA