import React from 'react'

function useCounter() {
    const [count, setCount]=React.useState(0);
        function increaseIt()
        {
            setCount(count+1);
        }
        function decreaseIt()
        {
            setCount(count-1);
        }

        return [count, increaseIt, decreaseIt]
}

export default useCounter