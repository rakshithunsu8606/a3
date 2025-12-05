import React, { Component } from 'react'

export default class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            Count: 0
        }
    }

    handleDec = () => {
        this.setState({
            Count: this.state.Count - 1
        })
    }

    handleInc = () => {
        this.setState({
            Count: this.state.Count + 1
        })


    }



    render() {
        return (
            <div>
                <button disabled={this.state.Count === 0} onClick={this.handleDec}>-</button>
                <span>{this.state.Count}</span>
                <button disabled={this.state.Count === 5} onClick={this.handleInc}>+</button>
            </div>
        )
    }
}
