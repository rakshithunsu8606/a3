import React, { useState } from 'react'
import CourseState from '../CourseState/CourseState';
import CourseState1 from '../CourseState1/CourseState1';

function CourseFunc() {
    const [name, setName] = useState('BCA')
    const [Fees, setFees] = useState('25000')

    const handleclick = () => {
        console.log("jjj");

        setName('BBA')
        setFees('80000')

    }

    return (
        <div>
            <h2>Course Function Based Componet</h2>
            <h3>My course Name:{name}</h3>
            <h3>My course Fees:{Fees}</h3>

            <CourseState1 currentCourse={name}/>

            <button onClick={handleclick}>Click Here</button>
        </div>
    )
}

export default CourseFunc