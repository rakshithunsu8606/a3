import React, { Component } from 'react'

export default class Timer extends Component {
    //1.
    constructor(props) {
        console.log("1. constructor");

        super(props);

        this.state = {
            timer: new Date()
        }
    }

    tick = () => {
        // console.log("tick");

        this.setState({
            timer: new Date()
        })

    }


    //3.
    componentDidMount = () => {
        console.log("3.componentDidMount");

        this.Ref = setInterval(this.tick, 1000)
    }

    //5.
    componentDidUpdate = (prevProps, prevState) => {
        console.log("5.componentDidUpdate");

        console.log("previous State Value", prevState.timer);
        console.log("previous Props Value", this.state.timer);
    }

    //6.
    componentDidUpdate = () => {
        console.log("6.componentDidUpdate");

        clearInterval(this.Ref)
    }

    //2.
    render() {
        console.log("2/4 render");

        return (
            <div>
                {
                    this.state.timer.toLocaleTimeString()
                }
            </div>
        )
    }
}
