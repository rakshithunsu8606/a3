import React, { useEffect, useState } from 'react';

function TimerFunc(props) {

    const [time, setTime] = useState(new Date())

    const tick = () => {
        setTime(new Date())
    }

    useEffect(() => {

        const Ref = setInterval(tick, 1000)

        return (() => {
            clearInterval(Ref)
        })
        
    }, [])

    return (
        <div>
            {time.toLocaleTimeString()}
        </div>
    );
}

export default TimerFunc;