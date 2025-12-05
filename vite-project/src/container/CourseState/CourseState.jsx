import React, { Component } from 'react'

export default class CourseState extends Component {
    render() {
        return (
            <div>
                <h3>
                    Our Course:{
                        this.props.currentCourse === 'BCA'?
                            'Web Devlpment':
                            'Banking'
                    }
                </h3>
            </div>
        )
    }
}
