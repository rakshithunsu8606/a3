import React, { Component } from 'react'

export default class
    extends Component {
    constructor(props) {
        super(props);

        this.state = {
            showPass: true //pass word dekay ena mate true na jova mate false
        }
    }

    handlechange = () => {
        console.log("klk");
        
        this.setState({
            showPass:!this.state.showPass   // true thi false && flase thi true karee
        })
    }

    render() {
        return (
            <div>   
                <div className='input'>
                    <input type={this.state.showPass ? "text" : "password"} placeholder='Enter The Password' />

                    <button onClick={this.handlechange}><i className={this.state.showPass ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"}></i></button>
                </div>

            </div>
        )
    }
}
