import React, { Component } from 'react'

export default class FeesFunc extends Component {
    render() {
        console.log(this.props.seleCourse);

        let feeData = {
            full_Stack: '$300',
            uiux: '$500',
            Data_Science: '$800',
            python: '$400'
        }

        console.log(feeData);
        
        return (
            <div>
                <h4>{feeData[this.props.seleCourse]}</h4>
            </div>
        )
    }
}
