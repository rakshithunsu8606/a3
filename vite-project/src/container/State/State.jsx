import React, { Component } from 'react'

export default class State extends Component {
    render() {
        return (
            <div>
                <h4>
                    Our State:{
                        this.props.currentCountry === 'India' ?
                            'Gujarat,Rajsthan' :
                            'California ,Colorado'
                    }
                </h4>
            </div>
        )
    }
}
