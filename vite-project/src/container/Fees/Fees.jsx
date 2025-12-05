import React, { Component } from 'react'
import FeesFunc from '../FeesFunc/FeesFunc';
import Course from '../Course/Course';

export default class Fees extends Component {
    constructor(props) {
        super(props);

        this.state = {
            selectCourse: ''
        }        

    }



    handleChange = (e) => {
        console.log("lll", e.target.value);

        this.setState({
            selectCourse: e.target.value
        })

        
    }

    
    render() {

        return (
            <div>
                <select name="" id="" onChange={this.handleChange}>
                    <option value="0">--Select--</option>
                    <option value="full_Stack">Full_Stack</option>
                    <option value="uiux">Ui/Ux</option>
                    <option value="Data_Science">Data_Science</option>
                    <option value="python">Python</option>
                </select>

                <FeesFunc seleCourse={this.state.selectCourse} />
            </div>
        )
    }
}
