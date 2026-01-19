import React from 'react'
import useCounter from './useCounter'

function Counter() {
    const[count, increaseIt, decreaseIt]= useCounter()

    // const [count, setCount]=React.useState(0);
    // function increaseIt()
    // {
    //     setCount(count+1);
    // }
    // function decreaseIt()
    // {
    //     setCount(count-1);
    // }
  return (
    <div>
       <h3>The count is {count}</h3>
       <button onClick={increaseIt}>Increase</button>
       <button onClick={decreaseIt}>Decrease</button>
    </div>
  )
}

export default Counter