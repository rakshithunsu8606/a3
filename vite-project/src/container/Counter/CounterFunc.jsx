import React, { useState } from 'react';

function CounterFunc(props) {
    const [Count, setCounter] = useState(0)

    const handleDec = () => {
        setCounter(Count - 1)
    }

    const handleInc = () => {
        setCounter(Count + 1)
    }

    return (
        <div>
            <div>
                <button disabled={Count === 0} onClick={handleDec}>-</button>
                <span>{Count}</span>
                <button disabled={Count === 5} onClick={handleInc}>+</button>
            </div>
        </div>
    );
}

export default CounterFunc;