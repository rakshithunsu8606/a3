import React, { useState } from 'react';
import CourseState1 from '../CourseState1/CourseState1';

function Course(props) {
    const [selectCourse, selCourse] = useState('')

    const handleChange = (e) => {
        console.log("lll",e.target.value);

        selCourse(e.target.value)
    }

    console.log(selectCourse);
    

    return (
        <div>
            <select name="" id="" onChange={handleChange}>
                <option value="0">--Select--</option>
                <option value="full_Stack">Full_Stack</option>
                <option value="uiux">Ui/Ux</option>
                <option value="Data_Science">Data_Science</option>
                <option value="python">Python</option>
            </select>

            <CourseState1 seleCourse={selectCourse}/>
        </div>
    );
}

export default Course;