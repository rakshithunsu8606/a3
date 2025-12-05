import React, { Component } from 'react'
import State from '../State/State';

export default class Country extends Component {
    constructor(props) {
        super(props);

        this.state = {
            name: 'India',
            population: '140 Billons'
        }
    }

    handleclick = () => {
        console.log("ddd");

        this.setState({
            name: 'USA',
            population: '25 Billon'
        })

    }


    render() {
        return (
            <div>
                <h2>Country based Component</h2>
                <h2>My Country Name is:{this.state.name}</h2>
                <p>Our Country Population:{this.state.population}</p>

                <State currentCountry={this.state.name}/>

                <button onClick={this.handleclick}>Click Here</button>
            </div>
        )
    }
}

// rcc
