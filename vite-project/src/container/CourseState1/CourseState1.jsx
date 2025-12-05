import React from 'react';

function CourseState1({seleCourse}) {
    console.log(seleCourse);

    let feeData={
        full_Stack:'$300',
        uiux:'$500',
        Data_Science:'$800',
        python:'$400'
    }

    console.log(feeData,seleCourse,feeData[seleCourse]);
    
    
    return (
        <div>
            <h4>{feeData[seleCourse]}</h4>
        </div>
    );
}

export default CourseState1;